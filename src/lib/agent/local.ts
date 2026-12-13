import {
  findByLabel,
  imageSource,
  lineSource,
  markers,
  negativeNetCells,
  pageSource,
  pagesMatchingDays,
  positiveNetCells,
  questions,
  quoteClaim,
  reliableNotes,
  scribbles,
  searchComments,
  sideChecks,
  tradesFor,
  unreadNotes,
  winrateTension,
  type DescribedCell,
} from "../journal/engine";
import { pages as seedPages } from "../journal/seed";
import { behaviorClaims } from "../journal/behavior";
import type { AgentAnswer, Claim, JournalDB, Page, PendingChange, SourceRef } from "../journal/types";

const FA = "۰۱۲۳۴۵۶۷۸۹";

export function normalizeQuery(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)))
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function dbOf(db: JournalDB): JournalDB {
  return { pages: db.pages.length ? db.pages : seedPages, trades: db.trades, notes: db.notes };
}

function extractDays(q: string, pages: Page[]): number[] {
  const found = new Set<number>();
  for (const match of q.matchAll(/روز\s*(\d{1,2})/g)) found.add(Number(match[1]));
  for (const page of pages) {
    if (new RegExp(`(?:^|\\s)${page.day}(?:\\s|$)`).test(q)) found.add(page.day);
  }
  return [...found];
}

function scopePages(db: JournalDB, days: number[]): Page[] {
  return pagesMatchingDays(db, days);
}

function sortClaims(claims: Claim[]): Claim[] {
  const order = { recorded: 0, reading: 1, analysis: 2, unknown: 3 };
  return [...claims].sort((a, b) => order[a.tag] - order[b.tag]);
}

function has(q: string, pattern: RegExp) {
  return pattern.test(q);
}

export function runLocalAgent(raw: string, incoming: JournalDB, memory: string[]): AgentAnswer {
  const db = dbOf(incoming);
  const q = normalizeQuery(raw);
  const steps: AgentAnswer["steps"] = [];
  const claims: Claim[] = [];
  const days = extractDays(q, db.pages);
  const scope = scopePages(db, days);

  steps.push({
    tool: "list_pages",
    detail: db.pages.map((p) => p.dateLabel).join(" · "),
  });

  if (!q) {
    return finish("چیزی برای جست‌وجو نبود", steps, [
      { tag: "unknown", text: "متنی نوشته نشده.", sources: [] },
    ]);
  }

  const pending = mutation(q, db, scope);
  if (has(q, /حذف|یادداشت کن|ثبت کن|اضافه کن/)) {
    if (pending) {
      steps.push({ tool: "propose_change", detail: pending.summary });
      return {
        title: "قبل از تغییر، تأیید لازم است",
        steps,
        claims: [
          {
            tag: "unknown",
            text: "هنوز چیزی در ژورنال عوض نشده. اگر تأیید کنید، فقط همان یادداشت ثبت یا حذف می‌شود.",
            sources: [],
          },
        ],
        pending,
        mode: "journal",
        memoryNote: null,
        notice: null,
      };
    }
    return finish("تغییری انجام نشد", steps, [
      {
        tag: "unknown",
        text: "برای یادداشت، متن را بعد از «یادداشت کن» بنویسید. برای حذف، اول باید یادداشتی ثبت شده باشد.",
        sources: [],
      },
    ]);
  }

  if (has(q, /هفته/)) {
    steps.push({ tool: "resolve_week", detail: "برچسب هفته در برگه‌ها نیست" });
    claims.push({
      tag: "unknown",
      text: "در این پرونده هفته ثبت نشده. برگه‌ها روز ۱۲ و روز ۱۳ از ماه ۹ سال ۲۳ هستند. آن‌ها را به‌جای هفتهٔ پنجم یا ششم حساب نمی‌کنم.",
      sources: db.pages.map(pageSource),
    });
  }

  const wantLoss = has(q, /ضرر|زیان/) || (has(q, /باخت/) && !has(q, /برد و باخت|بردوباخت/));
  const wantPsych = has(q, /روان|احساس|صبر|عصب|حال/);
  const wantReport = has(q, /گزارش|عملکرد|خلاصه|این ماه/);
  const wantStop = has(q, /حد ?ضرر|استاپ|stop/);
  const wantBehavior = has(q, /رفتار|سشن|بازار|الگو|انضباط/);
  const wantImage = has(q, /عکس|تصویر|یادداشت|دست‌?خط/);
  const wantMetric = metricPattern(q);
  const wantMood = wantPsych || (has(q, /مقایسه/) && !wantMetric && !wantStop);
  const plainDayReview =
    has(q, /بررسی|ببین/) && !wantMetric && !wantStop && !wantReport && !wantMood && !wantLoss;

  if (wantMetric) {
    steps.push({ tool: "find_label", detail: wantMetric.label });
    const found = findByLabel(scope, wantMetric.re);
    if (!found.length) {
      claims.push({
        tag: "unknown",
        text: `برچسبی شبیه «${wantMetric.label}» در محدودهٔ جست‌وجو پیدا نشد.`,
        sources: scope.map(pageSource),
      });
    }
    for (const cell of found) citeValue(claims, cell);
    if (wantMetric.label === "winrate") {
      for (const page of scope) pushWinrate(claims, steps, page);
    }
  }

  if ((wantLoss && !wantStop && !wantMetric) || plainDayReview) {
    diagnose(claims, steps, scope, db);
  }

  if (wantMood) {
    compareMood(claims, steps, scope, db.pages);
  }

  if (wantReport || has(q, /عملکرد/)) {
    report(claims, steps, scope);
  }

  if (wantStop) {
    stops(claims, steps, db, scope);
  }

  if (wantBehavior) {
    steps.push({ tool: "behavior", detail: "جهت، وین‌ریت، یادداشت، حد ضرر؛ بدون قیمت بازار" });
    claims.push(...behaviorClaims({ ...db, pages: scope }));
  }

  if (wantImage || (wantLoss && claims.some((c) => c.tag === "unknown"))) {
    openSources(claims, steps, scope);
  }

  if (!claims.length) {
    const hits = searchComments(scope, raw.trim());
    steps.push({
      tool: "search_text",
      detail: hits.length ? `${hits.length} خط` : "در متنِ خوانده‌شده نبود",
    });
    if (hits.length) {
      for (const hit of hits) claims.push(quoteClaim(hit.page, hit.line));
    } else {
      overview(claims, scope);
    }
  }

  const memoryNote = scope.length === 1 ? `آخرین تمرکز: ${scope[0].dateLabel}` : null;
  if (memory.length && has(q, /حافظه|قبلا|همین|ادامه/)) {
    claims.push({
      tag: "analysis",
      text: `حافظهٔ این گفتگو: ${memory.slice(-4).join(" | ")}`,
      sources: [],
    });
  }

  const title = days.length
    ? scope.map((p) => `روز ${p.day}`).join(" و ")
    : "جست‌وجوی ژورنال";

  return finish(title, steps, claims, memoryNote);
}

function finish(
  title: string,
  steps: AgentAnswer["steps"],
  claims: Claim[],
  memoryNote: string | null = null,
): AgentAnswer {
  return {
    title,
    steps,
    claims: sortClaims(dedupe(claims)),
    pending: null,
    mode: "journal",
    memoryNote,
    notice: null,
  };
}

function dedupe(claims: Claim[]): Claim[] {
  const seen = new Set<string>();
  return claims.filter((c) => {
    const key = `${c.tag}:${c.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function citeValue(claims: Claim[], cell: DescribedCell) {
  if (cell.cell.kind === "blank" || cell.cell.raw === "") {
    claims.push({
      tag: "recorded",
      text: `${cell.page.dateLabel}، ستون ${cell.label ?? "بدون برچسب"} خالی است. عددی نوشته نشده.`,
      sources: [cell.source],
    });
    return;
  }
  if (cell.cell.uncertain) {
    claims.push({
      tag: "reading",
      text: `${cell.page.dateLabel}، کنار ${cell.label ?? "بدون برچسب"} نوشته شده «${cell.cell.raw}». ${cell.cell.uncertain}`,
      sources: [cell.source, imageSource(cell.page)],
    });
    return;
  }
  claims.push({
    tag: "recorded",
    text: `${cell.page.dateLabel}، ${cell.label ?? "خانهٔ بدون برچسب"}: ${cell.cell.raw}`,
    sources: [cell.source],
  });
}

function diagnose(claims: Claim[], steps: AgentAnswer["steps"], scope: Page[], db: JournalDB) {
  const neg = negativeNetCells(scope);
  const pos = positiveNetCells(scope);
  steps.push({
    tool: "find_negative_net",
    detail: `${neg.length} خانهٔ سود/زیان منفی، ${pos.length} خانهٔ مثبت`,
  });
  if (!neg.length && !pos.length) {
    claims.push({
      tag: "unknown",
      text: "در این محدوده خانه‌ای با برچسب PNL یا Net Profit یا N.P که بشود آن را عدد دانست پیدا نشد.",
      sources: scope.map(pageSource),
    });
  }
  for (const cell of pos) citeValue(claims, cell);
  for (const cell of neg) citeValue(claims, cell);
  if (pos.length && neg.length) {
    claims.push({
      tag: "analysis",
      text: "هم عدد مثبت و هم عدد منفی با برچسب سود یا زیان ثبت شده. یکی را به‌عنوان رقم نهایی روز انتخاب نمی‌کنم.",
      sources: [...pos, ...neg].map((cell) => cell.source),
    });
  }

  for (const page of scope) {
    pushChecks(claims, steps, page);
    const causal = reliableNotes(page).filter((line) =>
      /چون|دلیل|علت|به‌خاطر|بخاطر|باعث/.test(line.text ?? ""),
    );
    steps.push({
      tool: "read_comments",
      detail: `${page.dateLabel}: ${reliableNotes(page).length} خط قابل‌نقل، ${causal.length} خط با واژهٔ علت`,
    });
    for (const line of reliableNotes(page)) claims.push(quoteClaim(page, line));
    for (const line of questions(page)) {
      claims.push({
        tag: line.confidence === "high" ? "recorded" : "reading",
        text: `سؤال نوشته‌شده روی خط ${line.line}، نه یک رویداد: «${line.text}»`,
        sources: [lineSource(page, line)],
      });
    }
    for (const line of markers(page)) {
      const rest = page.comments.find((c) => c.line === line.line && c.role === "note");
      claims.push({
        tag: "recorded",
        text: `خط ${line.line} عنوان «${line.text}» دارد${
          rest && !rest.text ? "، ولی جملهٔ زیرش با اطمینان خوانده نشده و نقل نمی‌شود." : "."
        }`,
        sources: [lineSource(page, line), imageSource(page)],
      });
    }
    if (!causal.length) {
      claims.push({
        tag: "unknown",
        text: `${page.dateLabel}: در خط‌هایی که مطمئن یا نیمه‌مطمئن خوانده شد، جمله‌ای با «چون / دلیل / باعث» نیست. علت ضرر یا سود را از پیش خودم نمی‌سازم.`,
        sources: [pageSource(page), imageSource(page)],
      });
    }
    const crossed = scribbles(page);
    if (crossed.length) {
      claims.push({
        tag: "recorded",
        text: `${page.dateLabel}: ${crossed.length} بخش خط‌خورده است و متن زیرش خوانده نمی‌شود.`,
        sources: crossed.map((line) => lineSource(page, line)),
      });
    }
    const missed = unreadNotes(page);
    if (missed.length) {
      claims.push({
        tag: "unknown",
        text: `${page.dateLabel}: ${missed.length} خط یادداشت روی عکس هست، ولی خوانش مطمئنی از آن‌ها ذخیره نشده. برای همان خط‌ها به عکس برگه نگاه کنید.`,
        sources: [imageSource(page), ...missed.slice(0, 3).map((line) => lineSource(page, line))],
      });
    }
  }

  const userNotes = db.notes.filter((n) => scope.some((p) => p.id === n.pageId));
  if (userNotes.length) {
    steps.push({ tool: "search_notes", detail: `${userNotes.length} یادداشت تأییدشده` });
    for (const note of userNotes) {
      claims.push({
        tag: "recorded",
        text: `یادداشت تأییدشده: ${note.body}`,
        sources: [{ type: "note", id: note.id, label: "یادداشت", pageId: note.pageId ?? undefined }],
      });
    }
  }
}

function pushChecks(claims: Claim[], steps: AgentAnswer["steps"], page: Page) {
  const checks = sideChecks(page).filter((c) => c.partSum != null);
  steps.push({ tool: "consistency", detail: `${page.dateLabel}: ${checks.length} جمع ستونی` });
  const matchedCols: string[] = [];
  for (const check of checks) {
    if (check.partSum == null) continue;
    const sideText = check.parts.map((p) => `${p.side} ${p.raw || "خالی"}`).join("، ");
    if (check.matched === true) matchedCols.push(check.column);
    if (check.matched === false) {
      claims.push({
        tag: "analysis",
        text: `${page.dateLabel}، ستون «${check.column}»: جمع ردیف‌ها ${trimNum(check.partSum)} است و با عدد سرستون (${check.headerNumbers.join(" و ")}) یکی نیست. هر دو ثبت می‌مانند.`,
        sources: [pageSource(page)],
      });
    }
    if (check.matched == null && /n\.p|net profit/i.test(check.column)) {
      const others = positiveNetCells([page])
        .concat(negativeNetCells([page]))
        .filter((d) => d.table.id !== check.table.id && d.parsed != null);
      const clash = others.filter((d) => Math.abs((d.parsed ?? 0) - (check.partSum ?? 0)) > 0.05);
      const agree = others.filter((d) => Math.abs((d.parsed ?? 0) - (check.partSum ?? 0)) <= 0.05);
      if (clash.length || agree.length) {
        const bits = [`${page.dateLabel}: جمع ردیف‌های ${check.column} برابر ${trimNum(check.partSum)} است (${sideText}).`];
        if (agree.length) bits.push(`با ${agree.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} می‌خواند.`);
        if (clash.length) bits.push(`با ${clash.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} یکی نیست.`);
        claims.push({
          tag: "analysis",
          text: bits.join(" "),
          sources: [pageSource(page), ...others.map((d) => d.source)],
        });
      }
    }
  }
  if (matchedCols.length) {
    claims.push({
      tag: "analysis",
      text: `${page.dateLabel}: جمع لانگ و شورت با سرستون این ستون‌ها می‌خواند: ${matchedCols.join("، ")}.`,
      sources: [pageSource(page)],
    });
  }
  pushWinrate(claims, steps, page);
}

function pushWinrate(claims: Claim[], steps: AgentAnswer["steps"], page: Page) {
  const tension = winrateTension(page);
  if (!tension) return;
  steps.push({ tool: "winrate_check", detail: `${page.dateLabel}: ${tension.wins}/${tension.total}` });
  const computed = tension.computed.toFixed(2);
  const recorded = Number(String(tension.recorded).replace(",", "."));
  const close = Number.isFinite(recorded) && Math.abs(recorded - tension.computed) < 1;
  claims.push({
    tag: "analysis",
    text: close
      ? `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} با ${tension.wins} برد از ${tension.total} معامله تقریباً یکی است.`
      : `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} است. از جدول جهت‌ها ${tension.wins} برد از ${tension.total} می‌شود حدود ${computed}٪. این دو ثبت با هم نمی‌خوانند؛ هیچ‌کدام را اصلاح نمی‌کنم.`,
    sources: [pageSource(page)],
  });
}

function compareMood(claims: Claim[], steps: AgentAnswer["steps"], scope: Page[], all: Page[]) {
  const pages = scope.length >= 2 ? scope : all;
  steps.push({
    tool: "compare_notes",
    detail: pages.map((p) => p.dateLabel).join(" در برابر "),
  });
  if (pages.length < 2) {
    claims.push({
      tag: "unknown",
      text: "برای مقایسه حداقل دو روز لازم است. در پرونده فقط همین برگه‌ها هستند.",
      sources: pages.map(pageSource),
    });
  }
  for (const page of pages) {
    const notes = reliableNotes(page);
    if (!notes.length) {
      claims.push({
        tag: "unknown",
        text: `${page.dateLabel}: یادداشت قابل‌نقل برای مقایسهٔ حال روانی نیست.`,
        sources: [imageSource(page)],
      });
      continue;
    }
    for (const line of notes) claims.push(quoteClaim(page, line));
  }
  claims.push({
    tag: "analysis",
    text: "تفاوت حال را فقط با همین واژه‌های خوانده‌شده می‌شود دید. این مقایسه تشخیص روان‌شناختی نیست و علت عددهای جدول هم نیست، مگر جایی که خود جمله علت را گفته باشد.",
    sources: pages.map(imageSource),
  });
}

function report(claims: Claim[], steps: AgentAnswer["steps"], scope: Page[]) {
  steps.push({
    tool: "period_report",
    detail: `پوشش: ${scope.map((p) => `روز ${p.day}`).join("، ")} از ماه ۹ سال ۲۳`,
  });
  claims.push({
    tag: "recorded",
    text: `پوشش پرونده فقط ${scope.map((p) => p.dateLabel).join(" و ")} است. روزهای دیگر این ماه اینجا نیستند و صفر فرض نمی‌شوند.`,
    sources: scope.map(pageSource),
  });
  for (const page of scope) {
    const cells = findByLabel([page], /pnl|net profit|n\.p|winrate|p\.factor|p\.f|in bl|out bl/i).filter(
      (c) => !c.cell.uncertain && c.cell.kind === "value" && c.cell.raw,
    );
    for (const cell of cells) citeValue(claims, cell);
    pushChecks(claims, steps, page);
  }
}

function stops(claims: Claim[], steps: AgentAnswer["steps"], db: JournalDB, scope: Page[]) {
  const broken = tradesFor(db, { respectedStop: false });
  const missing = tradesFor(db, { respectedStop: "missing" });
  const kept = tradesFor(db, { respectedStop: true });
  steps.push({
    tool: "search_trades",
    detail: `تخلف ${broken.length}، رعایت‌شده ${kept.length}، ثبت‌نشده ${missing.length}، کل ${db.trades.length}`,
  });
  const word = searchComments(scope, "حد");
  if (!db.trades.length) {
    claims.push({
      tag: "unknown",
      text: "معاملهٔ تکی با فیلد حد ضرر در ژورنال نیست. برگه‌ها فقط جمع روز را دارند. از روی جمع نمی‌شود گفت کدام معامله حد ضرر را رد کرده.",
      sources: scope.map(pageSource),
    });
  }
  for (const trade of broken) {
    claims.push({
      tag: "recorded",
      text: `${trade.symbol} ${trade.side}: فیلد رعایت حد ضرر = خیر.${trade.recordedReason ? ` دلیل ثبت‌شده: ${trade.recordedReason}` : " دلیل ثبت‌شده خالی است."}`,
      sources: [{ type: "trade", id: trade.id, label: trade.symbol, pageId: trade.pageId ?? undefined }],
    });
  }
  if (db.trades.length && !broken.length) {
    claims.push({
      tag: "recorded",
      text: "میان معامله‌های ثبت‌شده، موردی با «حد ضرر رعایت نشده» نیست.",
      sources: [],
    });
  }
  if (!word.length) {
    claims.push({
      tag: "unknown",
      text: "عبارت حد ضرر در خط‌های خوانده‌شدهٔ این برگه‌ها پیدا نشد.",
      sources: scope.map(imageSource),
    });
  }
}

function openSources(claims: Claim[], steps: AgentAnswer["steps"], scope: Page[]) {
  steps.push({
    tool: "read_image",
    detail: scope.map((p) => p.image).join(" "),
  });
  for (const page of scope) {
    const unread = unreadNotes(page).length + scribbles(page).length;
    claims.push({
      tag: "recorded",
      text: `عکس اصلی ${page.dateLabel} در پرونده است. ${unread ? `${unread} قسمت از یادداشت یا خط‌خورده بدون متنِ مطمئن مانده.` : "یادداشت قابل‌نقل جدا ذخیره شده."}`,
      sources: [imageSource(page)],
    });
  }
}

function overview(claims: Claim[], scope: Page[]) {
  claims.push({
    tag: "recorded",
    text: `پرونده ${scope.map((p) => p.dateLabel).join(" و ")} را دارد. سؤال را مشخص‌تر بپرسید: ضرر روز، مقایسهٔ یادداشت‌ها، گزارش، یا حد ضرر.`,
    sources: scope.map(pageSource),
  });
}

function metricPattern(q: string): { label: string; re: RegExp } | null {
  if (has(q, /وین\s*ریت|winrate|درصد برد/)) return { label: "winrate", re: /^winrate$/i };
  if (has(q, /پی ?ان ?ال|\bpnl\b/)) return { label: "PNL", re: /^pnl$/i };
  if (has(q, /سود خالص|نت پروفیت|net profit/)) return { label: "Net Profit", re: /net profit|n\.p/i };
  if (has(q, /ضریب|پروفیت فاکتور|profit factor/)) return { label: "P.Factor", re: /p\.factor|p\.f/i };
  if (has(q, /دراودان|افت/)) return { label: "drawdown", re: /d\.d|b\.d/i };
  return null;
}

function mutation(q: string, db: JournalDB, scope: Page[]): PendingChange | null {
  const id = `chg-${Date.now()}`;
  if (has(q, /حذف/)) {
    const note = [...db.notes].reverse()[0];
    if (!note) return null;
    return {
      id,
      op: "delete_note",
      noteId: note.id,
      summary: `حذف یادداشت: ${note.body.slice(0, 80)}`,
    };
  }
  if (has(q, /یادداشت کن|ثبت کن|اضافه کن/)) {
    const body = q.split(/یادداشت کن|ثبت کن|اضافه کن/).at(-1)?.replace(/^[:\s]+/, "").trim();
    if (!body) return null;
    return {
      id,
      op: "add_note",
      pageId: scope[0]?.id ?? db.pages[0]?.id,
      body,
      summary: `افزودن یادداشت روی ${scope[0]?.dateLabel ?? "برگه"}: ${body.slice(0, 80)}`,
    };
  }
  return null;
}

function trimNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}

export function applySources(claims: Claim[], extra: SourceRef[]): Claim[] {
  return claims.map((c) => ({ ...c, sources: c.sources.length ? c.sources : extra }));
}
