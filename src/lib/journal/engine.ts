import type {
  Cell,
  Claim,
  CommentLine,
  Confidence,
  JournalDB,
  Page,
  SheetTable,
  SourceRef,
  Trade,
} from "./types";

const CONF_RANK: Record<Confidence, number> = { low: 0, medium: 1, high: 2 };

export function cellId(pageId: string, tableId: string, r: number, c: number) {
  return `${pageId}:${tableId}:${r}:${c}`;
}

export function parseRaw(raw: string): number | null {
  const t = raw.trim().replace(/\s/g, "").replace("%", "").replace("$", "");
  if (!t) return null;
  if (/^[+-]?0\d+$/.test(t)) return null;
  if (/^[+-]?\d+,\d+$/.test(t)) return Number(t.replace(",", "."));
  if (/^[+-]?\d+\.\d{1,2}$/.test(t)) return Number(t);
  if (/^[+-]?\d+$/.test(t)) return Number(t);
  return null;
}

export function pageSource(page: Page): SourceRef {
  return { type: "page", id: page.id, label: page.dateLabel, pageId: page.id };
}

export function imageSource(page: Page): SourceRef {
  return {
    type: "image",
    id: page.id,
    label: `عکس ${page.dateLabel}`,
    pageId: page.id,
  };
}

export function lineSource(page: Page, line: CommentLine): SourceRef {
  return {
    type: "line",
    id: line.id,
    label: `خط ${line.line}، ${page.dateLabel}`,
    pageId: page.id,
    lineId: line.id,
  };
}

function cellSource(page: Page, table: SheetTable, r: number, c: number, cell: Cell): SourceRef {
  return {
    type: "cell",
    id: cellId(page.id, table.id, r, c),
    label: `${page.dateLabel} / ${table.title} / «${cell.raw || "خالی"}»`,
    pageId: page.id,
  };
}

export type DescribedCell = {
  page: Page;
  table: SheetTable;
  r: number;
  c: number;
  cell: Cell;
  label: string | null;
  parsed: number | null;
  source: SourceRef;
};

export function describeTable(page: Page, table: SheetTable): DescribedCell[] {
  const out: DescribedCell[] = [];
  table.rows.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell.kind === "blank") {
        out.push({
          page,
          table,
          r,
          c,
          cell,
          label: headerLabel(table, c),
          parsed: null,
          source: cellSource(page, table, r, c, cell),
        });
        return;
      }
      if (cell.kind === "label" && table.layout !== "inline-pairs") return;
      let label: string | null = null;
      let valueCell = cell;
      let vr = r;
      let vc = c;
      if (table.layout === "header-values") {
        if (r === 0 || cell.kind !== "value") return;
        label = table.rows[0]?.[c]?.raw ?? null;
      } else if (table.layout === "inline-pairs") {
        if (c % 2 === 1 || cell.kind !== "value") return;
        label = row[c + 1]?.kind === "label" ? row[c + 1].raw : null;
      } else if (cell.kind === "value") {
        const prev = row[c - 1];
        label = prev?.kind === "label" ? prev.raw : null;
      } else {
        return;
      }
      out.push({
        page,
        table,
        r: vr,
        c: vc,
        cell: valueCell,
        label,
        parsed: cell.uncertain ? null : parseRaw(cell.raw),
        source: cellSource(page, table, vr, vc, valueCell),
      });
    });
  });
  return out;
}

function headerLabel(table: SheetTable, c: number): string | null {
  if (table.layout !== "header-values") return null;
  return table.rows[0]?.[c]?.raw ?? null;
}

export function allValues(db: JournalDB): DescribedCell[] {
  return db.pages.flatMap((page) => page.tables.flatMap((table) => describeTable(page, table)));
}

export function pagesMatchingDays(db: JournalDB, days: number[]): Page[] {
  if (!days.length) return db.pages;
  return db.pages.filter((p) => days.includes(p.day));
}

export function reliableNotes(page: Page, min: Confidence = "medium"): CommentLine[] {
  return page.comments.filter(
    (c) =>
      c.role === "note" &&
      !c.unreadable &&
      c.text &&
      CONF_RANK[c.confidence] >= CONF_RANK[min],
  );
}

export function questions(page: Page, min: Confidence = "medium"): CommentLine[] {
  return page.comments.filter(
    (c) => c.role === "question" && c.text && CONF_RANK[c.confidence] >= CONF_RANK[min],
  );
}

export function markers(page: Page): CommentLine[] {
  return page.comments.filter((c) => c.role === "marker" && c.text);
}

export function unreadNotes(page: Page): CommentLine[] {
  return page.comments.filter((c) => c.role === "note" && !c.text && !c.unreadable);
}

export function scribbles(page: Page): CommentLine[] {
  return page.comments.filter((c) => c.unreadable);
}

const NET_LABEL = /^(pnl|net profit|n\.p)$/i;

export function isNetLabel(label: string | null): boolean {
  if (!label) return false;
  return NET_LABEL.test(label.trim());
}

export function negativeNetCells(pages: Page[]): DescribedCell[] {
  const db: JournalDB = { pages, trades: [], notes: [] };
  return allValues(db).filter(
    (d) => isNetLabel(d.label) && d.parsed != null && d.parsed < 0 && !d.cell.uncertain,
  );
}

export function positiveNetCells(pages: Page[]): DescribedCell[] {
  const db: JournalDB = { pages, trades: [], notes: [] };
  return allValues(db).filter(
    (d) => isNetLabel(d.label) && d.parsed != null && d.parsed > 0 && !d.cell.uncertain,
  );
}

export type SideCheck = {
  page: Page;
  table: SheetTable;
  column: string;
  partSum: number | null;
  headerNumbers: number[];
  parts: { side: string; raw: string; parsed: number | null; uncertain: boolean }[];
  matched: boolean | null;
};

export function sideChecks(page: Page): SideCheck[] {
  const checks: SideCheck[] = [];
  for (const table of page.tables) {
    if (table.layout !== "header-values") continue;
    const header = table.rows[0] ?? [];
    const body = table.rows.slice(1).filter((row) => /^(long|short)$/i.test(row.at(-1)?.raw ?? ""));
    if (body.length < 2) continue;
    header.forEach((h, c) => {
      if (c === header.length - 1) return;
      const parts = body.map((row) => {
        const cell = row[c];
        return {
          side: row.at(-1)?.raw ?? "",
          raw: cell?.raw ?? "",
          parsed: cell && !cell.uncertain ? parseRaw(cell.raw) : null,
          uncertain: Boolean(cell?.uncertain) || cell?.kind === "blank",
        };
      });
      const nums = parts.map((p) => p.parsed);
      const partSum = nums.every((n) => n != null) ? nums.reduce((a, b) => a + (b ?? 0), 0) : null;
      const headerNumbers = (h?.raw.match(/[+-]?\d+(?:[.,]\d+)?/g) ?? [])
        .map((token) => parseRaw(token))
        .filter((n): n is number => n != null);
      const matched =
        partSum == null || headerNumbers.length === 0
          ? null
          : headerNumbers.some((n) => Math.abs(n - partSum) < 0.051);
      checks.push({
        page,
        table,
        column: h?.raw ?? `ستون ${c + 1}`,
        partSum,
        headerNumbers,
        parts,
        matched,
      });
    });
  }
  return checks;
}

export function winrateTension(page: Page): { recorded: string; wins: number; total: number; computed: number } | null {
  const db: JournalDB = { pages: [page], trades: [], notes: [] };
  const winrate = allValues(db).find((d) => d.label?.toLowerCase() === "winrate" && d.parsed != null && !d.cell.uncertain);
  const side = page.tables.find((t) => t.layout === "header-values" && t.rows.slice(1).some((r) => /long/i.test(r.at(-1)?.raw ?? "")));
  if (!winrate || !side || winrate.parsed == null) return null;
  const header = side.rows[0] ?? [];
  const winCol = header.findIndex((h) => /win/i.test(h.raw) && !/winrate/i.test(h.raw));
  const countCol = header.findIndex((h) => /\d+/.test(h.raw) && h.kind === "value");
  if (winCol < 0) return null;
  const body = side.rows.slice(1);
  const wins = body.reduce((s, row) => s + (parseRaw(row[winCol]?.raw ?? "") ?? 0), 0);
  let total = 0;
  if (countCol >= 0) {
    total = body.reduce((s, row) => s + (parseRaw(row[countCol]?.raw ?? "") ?? 0), 0);
  }
  if (!total) return null;
  return { recorded: winrate.cell.raw, wins, total, computed: (wins / total) * 100 };
}

export function findByLabel(pages: Page[], pattern: RegExp): DescribedCell[] {
  const db: JournalDB = { pages, trades: [], notes: [] };
  return allValues(db).filter((d) => (d.label ? pattern.test(d.label) : false));
}

export function searchComments(pages: Page[], query: string): { page: Page; line: CommentLine }[] {
  const q = query.trim();
  if (!q) return [];
  const hits: { page: Page; line: CommentLine }[] = [];
  for (const page of pages) {
    for (const line of page.comments) {
      if (line.text && line.text.includes(q)) hits.push({ page, line });
    }
  }
  return hits;
}

export function tradesFor(db: JournalDB, filter: { respectedStop?: boolean | "missing"; day?: number }): Trade[] {
  return db.trades.filter((t) => {
    if (filter.respectedStop === "missing" && t.respectedStop !== null) return false;
    if (typeof filter.respectedStop === "boolean" && t.respectedStop !== filter.respectedStop) return false;
    if (filter.day != null) {
      const page = db.pages.find((p) => p.id === t.pageId);
      if (!page || page.day !== filter.day) return false;
    }
    return true;
  });
}

export function quoteClaim(page: Page, line: CommentLine): Claim {
  const tag = line.confidence === "high" ? "recorded" : "reading";
  const prefix = line.confidence === "high" ? "خوانده‌شده" : "خوانش متوسط، ممکن است جا افتاده باشد";
  return {
    tag,
    text: `${prefix}، خط ${line.line}: «${line.text}»`,
    sources: [lineSource(page, line), imageSource(page)],
  };
}

export function netClaim(d: DescribedCell): Claim {
  return {
    tag: "recorded",
    text: `${d.page.dateLabel}، برچسب ${d.label}: ${d.cell.raw}`,
    sources: [d.source],
  };
}
