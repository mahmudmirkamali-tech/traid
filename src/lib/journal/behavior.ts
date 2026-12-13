import {
  imageSource,
  negativeNetCells,
  pageSource,
  positiveNetCells,
  quoteClaim,
  reliableNotes,
  sideChecks,
  winrateTension,
} from "./engine";
import type { Claim, JournalDB, Page } from "./types";

const MOOD = /احساس|صبر|عصب|استراحت|حجم|جسم|طلا|کنترل/;
const STOP = new Set([
  "که",
  "توی",
  "خیلی",
  "روز",
  "قبل",
  "کمک",
  "کرد",
  "کردم",
  "اول",
  "فقط",
  "بهم",
  "حالم",
  "روی",
  "این",
  "با",
  "از",
  "به",
  "را",
  "و",
  "یا",
  "هم",
  "برای",
  "یک",
  "شدم",
  "کم",
]);

export type SideBar = { name: string; v: number };

function sideFa(raw: string): string {
  if (/long/i.test(raw)) return "لانگ";
  if (/short/i.test(raw)) return "شورت";
  return raw;
}

function trimNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}

export function sideBars(pages: Page[]): SideBar[] {
  const bars: SideBar[] = [];
  for (const page of pages) {
    for (const check of sideChecks(page)) {
      if (!/n\.p|net profit/i.test(check.column)) continue;
      for (const part of check.parts) {
        if (part.parsed == null || part.uncertain) continue;
        bars.push({ name: `${page.day} ${sideFa(part.side)}`, v: part.parsed });
      }
    }
  }
  return bars;
}

export function behaviorClaims(db: JournalDB): Claim[] {
  const claims: Claim[] = [];
  const pages = db.pages;

  for (const page of pages) {
    for (const check of sideChecks(page)) {
      if (!/n\.p|net profit/i.test(check.column)) continue;
      const known = check.parts.filter((p) => p.parsed != null && !p.uncertain);
      if (!known.length || check.partSum == null) continue;
      const sideText = known.map((p) => `${sideFa(p.side)} ${p.raw}`).join(" و ");
      claims.push({
        tag: "recorded",
        text: `${page.dateLabel}، ${check.column}: ${sideText}.`,
        sources: [pageSource(page)],
      });
      const long = known.find((p) => /long/i.test(p.side));
      const short = known.find((p) => /short/i.test(p.side));
      if (long?.parsed != null && short?.parsed != null) {
        const bothNeg = long.parsed < 0 && short.parsed < 0;
        const bothPos = long.parsed > 0 && short.parsed > 0;
        const bigger = Math.abs(long.parsed) >= Math.abs(short.parsed) ? "لانگ" : "شورت";
        claims.push({
          tag: "analysis",
          text: bothNeg
            ? `${page.dateLabel}: هر دو جهت منفی‌اند. این جمعِ ثبت‌شدهٔ دو ردیف است، نه جهت بازار.`
            : bothPos
              ? `${page.dateLabel}: هر دو جهت مثبت‌اند و ${bigger} عدد بزرگ‌تری دارد. اختلاف دو خانه است، نه گرایش بازار.`
              : `${page.dateLabel}: یک جهت مثبت و یکی منفی است. بازار از این دو خانه خوانده نمی‌شود.`,
          sources: [pageSource(page)],
        });
      }
      const others = positiveNetCells([page])
        .concat(negativeNetCells([page]))
        .filter((d) => d.table.id !== check.table.id && d.parsed != null);
      const clash = others.filter((d) => Math.abs((d.parsed ?? 0) - check.partSum!) > 0.05);
      const agree = others.filter((d) => Math.abs((d.parsed ?? 0) - check.partSum!) <= 0.05);
      if (clash.length || agree.length) {
        const bits = [`جمع ردیف‌ها ${trimNum(check.partSum)} است.`];
        if (agree.length) bits.push(`با ${agree.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} می‌خواند.`);
        if (clash.length) bits.push(`با ${clash.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} یکی نیست.`);
        claims.push({
          tag: "analysis",
          text: `${page.dateLabel}: ${bits.join(" ")} هیچ عددی اصلاح نمی‌شود.`,
          sources: [pageSource(page), ...others.map((d) => d.source)],
        });
      }
    }

    const tension = winrateTension(page);
    if (tension) {
      const recorded = Number(String(tension.recorded).replace(",", "."));
      const close = Number.isFinite(recorded) && Math.abs(recorded - tension.computed) < 1;
      claims.push({
        tag: "analysis",
        text: close
          ? `${page.dateLabel}: وین‌ریت ${tension.recorded} با ${tension.wins} برد از ${tension.total} تقریباً یکی است.`
          : `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} است. از جدول جهت‌ها ${tension.wins} برد از ${tension.total} می‌شود حدود ${tension.computed.toFixed(2)}٪. هر دو ثبت می‌مانند.`,
        sources: [pageSource(page)],
      });
    }
  }

  const seenWord = new Map<string, Set<string>>();
  for (const page of pages) {
    for (const line of reliableNotes(page)) {
      if (MOOD.test(line.text ?? "")) claims.push(quoteClaim(page, line));
      for (const word of line.text?.split(/[\s.،]+/) ?? []) {
        const token = word.replace(/[^\u0600-\u06FF]/g, "");
        if (token.length < 3 || STOP.has(token)) continue;
        const bag = seenWord.get(token) ?? new Set<string>();
        bag.add(page.id);
        seenWord.set(token, bag);
      }
    }
  }
  const shared = [...seenWord.entries()].filter(([, pagesHit]) => pagesHit.size >= 2);
  if (pages.length >= 2) {
    claims.push(
      shared.length
        ? {
            tag: "analysis",
            text: `واژه‌هایی که در یادداشت قابل‌نقل هر دو روز آمده: ${shared.map(([word]) => word).join("، ")}. تکرار واژه الگو است، نه علت سود یا ضرر.`,
            sources: pages.map(pageSource),
          }
        : {
            tag: "unknown",
            text: "واژهٔ مشترکی در یادداشت‌های قابل‌نقل هر دو روز نیست. الگوی تکرارشوندهٔ بین‌روزی ثبت نشده.",
            sources: pages.map(pageSource),
          },
    );
  }

  const broken = db.trades.filter((t) => t.respectedStop === false);
  const kept = db.trades.filter((t) => t.respectedStop === true);
  if (!db.trades.length) {
    claims.push({
      tag: "unknown",
      text: "انضباط حد ضرر از روی عکس سنجیده نمی‌شود. معاملهٔ تکی در برگه نیست؛ اگر اضافه کنید، همین‌جا شمرده می‌شود.",
      sources: pages.map(pageSource),
    });
  } else {
    claims.push({
      tag: "recorded",
      text: `از ${db.trades.length} معاملهٔ افزوده‌شده، ${broken.length} مورد حد ضرر را رعایت نکرده و ${kept.length} مورد رعایت کرده. بقیه فیلد خالی دارند.`,
      sources: db.trades.map((t) => ({
        type: "trade" as const,
        id: t.id,
        label: t.symbol,
        pageId: t.pageId ?? undefined,
      })),
    });
  }

  claims.push({
    tag: "unknown",
    text: "قیمت بازار، سشن، حجم بازار و اندیکاتور در این دو برگ نیست و ساخته نمی‌شود.",
    sources: pages.map(imageSource),
  });

  return claims;
}
