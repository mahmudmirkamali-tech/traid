import {
  findByLabel,
  negativeNetCells,
  pagesMatchingDays,
  positiveNetCells,
  questions,
  reliableNotes,
  scribbles,
  sideChecks,
  tradesFor,
  unreadNotes,
  winrateTension,
} from "../journal/engine";
import { behaviorClaims } from "../journal/behavior";
import type { JournalDB, PendingChange } from "../journal/types";

export type ToolCall = {
  id: string;
  name: string;
  arguments: string;
};

export function runTool(
  name: string,
  rawArgs: string,
  db: JournalDB,
): { output: unknown; pending: PendingChange | null; memory: string | null } {
  let args: Record<string, unknown> = {};
  try {
    args = rawArgs ? (JSON.parse(rawArgs) as Record<string, unknown>) : {};
  } catch {
    return { output: { error: "آرگومان ابزار JSON نیست" }, pending: null, memory: null };
  }
  const dayNum = Number(args.day);
  const day = args.day == null || args.day === "" || !Number.isFinite(dayNum) ? undefined : dayNum;
  const pages = pagesMatchingDays(db, day != null ? [day] : []);
  const page = day != null ? pages[0] : undefined;

  if (name === "list_pages") {
    return {
      output: db.pages.map((p) => ({
        id: p.id,
        dateLabel: p.dateLabel,
        day: p.day,
        month: p.month,
        year: p.year,
        image: p.image,
      })),
      pending: null,
      memory: null,
    };
  }

  if (name === "get_page") {
    if (!page) return { output: { error: "شماره روز لازم است" }, pending: null, memory: null };
    const values = page.tables.flatMap((table) =>
      table.rows.flatMap((row, r) =>
        row.map((cell, c) => ({
          id: `${page.id}:${table.id}:${r}:${c}`,
          table: table.title,
          raw: cell.raw,
          kind: cell.kind,
          uncertain: cell.uncertain ?? null,
        })),
      ),
    );
    return {
      output: {
        id: page.id,
        dateLabel: page.dateLabel,
        image: page.image,
        cells: values,
        readableNotes: reliableNotes(page).map((l) => ({
          id: l.id,
          line: l.line,
          confidence: l.confidence,
          text: l.text,
        })),
        questions: questions(page, "low")
          .filter((l) => l.text)
          .map((l) => ({ id: l.id, line: l.line, confidence: l.confidence, text: l.text })),
        scribbles: scribbles(page).map((l) => ({ id: l.id, line: l.line })),
        unreadLineCount: unreadNotes(page).length,
        userNotes: db.notes.filter((n) => n.pageId === page.id).map((n) => ({ id: n.id, body: n.body })),
      },
      pending: null,
      memory: null,
    };
  }

  if (name === "net_figures") {
    return {
      output: {
        negative: negativeNetCells(pages).map(slim),
        positive: positiveNetCells(pages).map(slim),
      },
      pending: null,
      memory: null,
    };
  }

  if (name === "consistency" && page) {
    return {
      output: {
        sides: sideChecks(page).map((c) => ({
          column: c.column,
          sum: c.partSum,
          headerNumbers: c.headerNumbers,
          matched: c.matched,
          parts: c.parts,
        })),
        winrate: winrateTension(page),
      },
      pending: null,
      memory: null,
    };
  }

  if (name === "behavior") {
    const scoped = { ...db, pages };
    return {
      output: behaviorClaims(scoped).map((c) => ({
        tag: c.tag,
        text: c.text,
        sources: c.sources,
      })),
      pending: null,
      memory: null,
    };
  }

  if (name === "find_label") {
    const label = String(args.label ?? "");
    let re = /$^/;
    if (/win/i.test(label)) re = /winrate/i;
    else if (/pnl/i.test(label)) re = /^pnl$/i;
    else if (/profit|n\.p/i.test(label)) re = /net profit|n\.p/i;
    else if (/factor|p\.f/i.test(label)) re = /p\.factor|p\.f/i;
    else re = new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    return {
      output: findByLabel(pages, re).map(slim),
      pending: null,
      memory: null,
    };
  }

  if (name === "search_trades") {
    const flag =
      args.respectedStop === true || args.respectedStop === "true"
        ? true
        : args.respectedStop === false || args.respectedStop === "false"
          ? false
          : args.respectedStop === "missing"
            ? "missing"
            : undefined;
    const list = tradesFor(db, {
      respectedStop: flag as boolean | "missing" | undefined,
      day,
    });
    return {
      output: {
        totalTrades: db.trades.length,
        matches: list.map((t) => ({
          id: t.id,
          symbol: t.symbol,
          side: t.side,
          pnl: t.pnl,
          respectedStop: t.respectedStop,
          recordedReason: t.recordedReason,
          pageId: t.pageId,
        })),
      },
      pending: null,
      memory: null,
    };
  }

  if (name === "update_memory") {
    const note = String(args.note ?? "").slice(0, 200);
    return { output: { saved: Boolean(note), note }, pending: null, memory: note || null };
  }

  if (name === "propose_change") {
    const op = args.op === "delete_note" ? "delete_note" : "add_note";
    const pending: PendingChange = {
      id: `chg-${Date.now()}`,
      op,
      summary: String(args.summary ?? "تغییر یادداشت"),
      pageId: typeof args.pageId === "string" ? args.pageId : page?.id,
      body: typeof args.body === "string" ? args.body : undefined,
      noteId: typeof args.noteId === "string" ? args.noteId : undefined,
    };
    return {
      output: { status: "waiting_for_user_confirmation", pending },
      pending,
      memory: null,
    };
  }

  return { output: { error: `ابزار ناشناخته: ${name}` }, pending: null, memory: null };
}

function slim(d: {
  label: string | null;
  cell: { raw: string; uncertain?: string };
  source: { id: string; label: string };
  page: { dateLabel: string };
}) {
  return {
    page: d.page.dateLabel,
    label: d.label,
    raw: d.cell.raw,
    uncertain: d.cell.uncertain ?? null,
    sourceId: d.source.id,
  };
}
