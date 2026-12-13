import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as Cell, i as Bar, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-5Htzv6JJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var v = (raw, uncertain) => uncertain ? {
	raw,
	kind: "value",
	uncertain
} : {
	raw,
	kind: "value"
};
var l = (raw) => ({
	raw,
	kind: "label"
});
var blank = () => ({
	raw: "",
	kind: "blank"
});
var line = (id, lineNo, ink, role, confidence, text, unreadable = false) => ({
	id,
	line: lineNo,
	ink,
	role,
	confidence,
	text,
	unreadable
});
var pages = [{
	id: "day-12",
	year: 23,
	month: 9,
	day: 12,
	pageNo: 1,
	dateLabel: "سال ۲۳، ماه ۹، روز ۱۲",
	image: "/journal/day-12.jpg",
	tables: [
		{
			id: "d12-top",
			title: "خلاصه روز",
			layout: "header-values",
			rows: [[
				l("PNL"),
				l("winrate"),
				l("Net Profit"),
				l("P.Factor"),
				l("out Blnc"),
				l("in Blnc")
			], [
				v("+21.8"),
				v("69.57"),
				v("43.92"),
				v("4,51"),
				v("257"),
				v("211")
			]]
		},
		{
			id: "d12-dd",
			title: "دراودان",
			layout: "cells",
			rows: [[
				v("0%"),
				l("D.B.DD"),
				v("1,94%"),
				l("Mx.B.D.D"),
				v("100.869 $", "نقطهٔ این عدد ممکن است جداکنندهٔ هزارگان باشد؛ خام نقل می‌شود."),
				l("Valum.T")
			]]
		},
		{
			id: "d12-side",
			title: "لانگ و شورت",
			layout: "header-values",
			rows: [
				[
					l("Net Profit"),
					l("P.Factor"),
					l("Los 6"),
					l("win 21"),
					v("27"),
					l("total.Tr")
				],
				[
					v("13.12"),
					v("2.44"),
					v("3"),
					v("9"),
					v("12"),
					l("Long")
				],
				[
					v("30.8"),
					v("10.03"),
					v("3"),
					v("12"),
					v("15"),
					l("Short")
				]
			]
		},
		{
			id: "d12-pips",
			title: "پیپ و میانگین",
			layout: "header-values",
			rows: [[
				l("LLT"),
				l("LwT"),
				l("Total PiPs"),
				l("AV PiPs"),
				l("AV Trade")
			], [
				v("-6"),
				v("11,92"),
				v("4423"),
				v("163,8"),
				v("1,62")
			]]
		},
		{
			id: "d12-pf2",
			title: "ضریب دوم",
			layout: "cells",
			rows: [[l("P.Factor"), v("1,95")]]
		}
	],
	comments: [
		line("d12-12", 12, "red", "question", "low", null),
		line("d12-12b", 12, "black", "note", "low", null),
		line("d12-13", 13, "black", "note", "low", null),
		line("d12-14", 14, "black", "note", "medium", "که چارت فقط طلا معامله کردم. اول روزم معامله باز نکردم."),
		line("d12-15", 15, "black", "note", "high", "استراحت کامل روز قبل خیلی کمک کرد."),
		line("d12-16q", 16, "red", "question", "medium", "توی چه بازه‌ای اصرار داشتی؟"),
		line("d12-16", 16, "black", "note", "medium", "توی کنترل احساسات مشکل داشتم. حالم عصبی بهم ریخت."),
		line("d12-17", 17, "black", "note", "low", null),
		line("d12-19", 19, "red", "question", "low", null),
		line("d12-20", 20, "black", "note", "low", null),
		line("d12-22m", 22, "red", "marker", "high", "نتیجه"),
		line("d12-22", 22, "black", "note", "low", null),
		line("d12-24", 24, "black", "note", "low", null),
		line("d12-26", 26, "black", "note", "low", null)
	]
}, {
	id: "day-13",
	year: 23,
	month: 9,
	day: 13,
	pageNo: 3,
	dateLabel: "سال ۲۳، ماه ۹، روز ۱۳",
	image: "/journal/day-13.jpg",
	tables: [{
		id: "d13-top",
		title: "خلاصه روز",
		layout: "inline-pairs",
		rows: [
			[
				v("5.06", "این خانه ممکن است ۵۲٫۰۶ باشد؛ قطعی نیست."),
				l("LWT"),
				v("52"),
				l("winrate"),
				v("257"),
				l("in BL")
			],
			[
				v("-5.8"),
				l("LLT"),
				v("016", "خامِ نوشته ۰۱۶ است؛ تبدیل به ۰٫۱۶ یا ۱۶ قطعی نیست."),
				l("P.Factor"),
				v("233"),
				l("out BL")
			],
			[
				v("-69.2", "خوانش رقم این خانه مطمئن نیست."),
				l("Av.RR"),
				v("-0.42"),
				l("Av Trade"),
				v("24"),
				l("Net Profit")
			]
		]
	}, {
		id: "d13-side",
		title: "لانگ و شورت",
		layout: "header-values",
		rows: [
			[
				l("N.P"),
				l("P.F"),
				l("Los 29"),
				l("win 32"),
				v("61"),
				l("Total Trade")
			],
			[
				v("-13"),
				v("0/6", "روی کاغذ شبیه ۰/۶ است؛ به‌عنوان ضریبِ قطعی حساب نمی‌شود."),
				v("10"),
				v("10"),
				v("20"),
				l("Long")
			],
			[
				v("-12"),
				blank(),
				v("19"),
				v("22"),
				v("41"),
				l("Short")
			]
		]
	}],
	comments: [
		line("d13-8", 8, "black", "note", "low", null),
		line("d13-9a", 9, "black", "note", "medium", "با حجم کم وارد شدم"),
		line("d13-9b", 9, "black", "note", "high", null, true),
		line("d13-10", 10, "black", "note", "low", null),
		line("d13-11", 11, "black", "note", "low", null),
		line("d13-13q", 13, "red", "question", "low", null),
		line("d13-13", 13, "black", "note", "low", null),
		line("d13-14", 14, "black", "note", "high", null, true),
		line("d13-16q", 16, "red", "question", "low", null),
		line("d13-16", 16, "black", "note", "low", null),
		line("d13-18", 18, "black", "note", "low", null),
		line("d13-20", 20, "red", "question", "low", null),
		line("d13-22a", 22, "black", "note", "medium", "وضعیت جسمی"),
		line("d13-22b", 22, "black", "note", "high", "صبر صبر صبر"),
		line("d13-24", 24, "blue", "note", "low", null),
		line("d13-26", 26, "blue", "note", "low", null)
	]
}];
var useJournal = create()(persist((set) => ({
	trades: [],
	notes: [],
	memory: [],
	thread: [],
	focusPageId: pages[0]?.id ?? "day-12",
	focusLineId: null,
	hydrated: false,
	setFocus: (focusPageId, focusLineId = null) => set({
		focusPageId,
		focusLineId
	}),
	addNote: (note) => set((s) => ({ notes: [...s.notes, note] })),
	deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
	addTrade: (trade) => set((s) => ({ trades: [...s.trades, trade] })),
	push: (turn) => set((s) => ({ thread: [...s.thread, turn].slice(-40) })),
	clearPending: () => set((s) => ({ thread: s.thread.map((turn) => turn.answer?.pending ? {
		...turn,
		answer: {
			...turn.answer,
			pending: null
		}
	} : turn) })),
	remember: (note) => note ? set((s) => ({ memory: [...s.memory, note].slice(-8) })) : void 0,
	resetJournal: () => set({
		trades: [],
		notes: [],
		memory: [],
		thread: [],
		focusPageId: pages[0]?.id ?? "day-12",
		focusLineId: null
	}),
	setHydrated: (hydrated) => set({ hydrated })
}), {
	name: "nema-journal-v1",
	skipHydration: true,
	partialize: (s) => ({
		trades: s.trades,
		notes: s.notes,
		memory: s.memory,
		thread: s.thread,
		focusPageId: s.focusPageId
	})
}));
var CONF_RANK = {
	low: 0,
	medium: 1,
	high: 2
};
function cellId(pageId, tableId, r, c) {
	return `${pageId}:${tableId}:${r}:${c}`;
}
function parseRaw(raw) {
	const t = raw.trim().replace(/\s/g, "").replace("%", "").replace("$", "");
	if (!t) return null;
	if (/^[+-]?0\d+$/.test(t)) return null;
	if (/^[+-]?\d+,\d+$/.test(t)) return Number(t.replace(",", "."));
	if (/^[+-]?\d+\.\d{1,2}$/.test(t)) return Number(t);
	if (/^[+-]?\d+$/.test(t)) return Number(t);
	return null;
}
function pageSource(page) {
	return {
		type: "page",
		id: page.id,
		label: page.dateLabel,
		pageId: page.id
	};
}
function imageSource(page) {
	return {
		type: "image",
		id: page.id,
		label: `عکس ${page.dateLabel}`,
		pageId: page.id
	};
}
function lineSource(page, line) {
	return {
		type: "line",
		id: line.id,
		label: `خط ${line.line}، ${page.dateLabel}`,
		pageId: page.id,
		lineId: line.id
	};
}
function cellSource(page, table, r, c, cell) {
	return {
		type: "cell",
		id: cellId(page.id, table.id, r, c),
		label: `${page.dateLabel} / ${table.title} / «${cell.raw || "خالی"}»`,
		pageId: page.id
	};
}
function describeTable(page, table) {
	const out = [];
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
					source: cellSource(page, table, r, c, cell)
				});
				return;
			}
			if (cell.kind === "label" && table.layout !== "inline-pairs") return;
			let label = null;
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
			} else return;
			out.push({
				page,
				table,
				r: vr,
				c: vc,
				cell: valueCell,
				label,
				parsed: cell.uncertain ? null : parseRaw(cell.raw),
				source: cellSource(page, table, vr, vc, valueCell)
			});
		});
	});
	return out;
}
function headerLabel(table, c) {
	if (table.layout !== "header-values") return null;
	return table.rows[0]?.[c]?.raw ?? null;
}
function allValues(db) {
	return db.pages.flatMap((page) => page.tables.flatMap((table) => describeTable(page, table)));
}
function pagesMatchingDays(db, days) {
	if (!days.length) return db.pages;
	return db.pages.filter((p) => days.includes(p.day));
}
function reliableNotes(page, min = "medium") {
	return page.comments.filter((c) => c.role === "note" && !c.unreadable && c.text && CONF_RANK[c.confidence] >= CONF_RANK[min]);
}
function questions(page, min = "medium") {
	return page.comments.filter((c) => c.role === "question" && c.text && CONF_RANK[c.confidence] >= CONF_RANK[min]);
}
function markers(page) {
	return page.comments.filter((c) => c.role === "marker" && c.text);
}
function unreadNotes(page) {
	return page.comments.filter((c) => c.role === "note" && !c.text && !c.unreadable);
}
function scribbles(page) {
	return page.comments.filter((c) => c.unreadable);
}
var NET_LABEL = /^(pnl|net profit|n\.p)$/i;
function isNetLabel(label) {
	if (!label) return false;
	return NET_LABEL.test(label.trim());
}
function negativeNetCells(pages) {
	return allValues({
		pages,
		trades: [],
		notes: []
	}).filter((d) => isNetLabel(d.label) && d.parsed != null && d.parsed < 0 && !d.cell.uncertain);
}
function positiveNetCells(pages) {
	return allValues({
		pages,
		trades: [],
		notes: []
	}).filter((d) => isNetLabel(d.label) && d.parsed != null && d.parsed > 0 && !d.cell.uncertain);
}
function sideChecks(page) {
	const checks = [];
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
					uncertain: Boolean(cell?.uncertain) || cell?.kind === "blank"
				};
			});
			const nums = parts.map((p) => p.parsed);
			const partSum = nums.every((n) => n != null) ? nums.reduce((a, b) => a + (b ?? 0), 0) : null;
			const headerNumbers = (h?.raw.match(/[+-]?\d+(?:[.,]\d+)?/g) ?? []).map((token) => parseRaw(token)).filter((n) => n != null);
			const matched = partSum == null || headerNumbers.length === 0 ? null : headerNumbers.some((n) => Math.abs(n - partSum) < .051);
			checks.push({
				page,
				table,
				column: h?.raw ?? `ستون ${c + 1}`,
				partSum,
				headerNumbers,
				parts,
				matched
			});
		});
	}
	return checks;
}
function winrateTension(page) {
	const winrate = allValues({
		pages: [page],
		trades: [],
		notes: []
	}).find((d) => d.label?.toLowerCase() === "winrate" && d.parsed != null && !d.cell.uncertain);
	const side = page.tables.find((t) => t.layout === "header-values" && t.rows.slice(1).some((r) => /long/i.test(r.at(-1)?.raw ?? "")));
	if (!winrate || !side || winrate.parsed == null) return null;
	const header = side.rows[0] ?? [];
	const winCol = header.findIndex((h) => /win/i.test(h.raw) && !/winrate/i.test(h.raw));
	const countCol = header.findIndex((h) => /\d+/.test(h.raw) && h.kind === "value");
	if (winCol < 0) return null;
	const body = side.rows.slice(1);
	const wins = body.reduce((s, row) => s + (parseRaw(row[winCol]?.raw ?? "") ?? 0), 0);
	let total = 0;
	if (countCol >= 0) total = body.reduce((s, row) => s + (parseRaw(row[countCol]?.raw ?? "") ?? 0), 0);
	if (!total) return null;
	return {
		recorded: winrate.cell.raw,
		wins,
		total,
		computed: wins / total * 100
	};
}
function findByLabel(pages, pattern) {
	return allValues({
		pages,
		trades: [],
		notes: []
	}).filter((d) => d.label ? pattern.test(d.label) : false);
}
function searchComments(pages, query) {
	const q = query.trim();
	if (!q) return [];
	const hits = [];
	for (const page of pages) for (const line of page.comments) if (line.text && line.text.includes(q)) hits.push({
		page,
		line
	});
	return hits;
}
function tradesFor(db, filter) {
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
function quoteClaim(page, line) {
	return {
		tag: line.confidence === "high" ? "recorded" : "reading",
		text: `${line.confidence === "high" ? "خوانده‌شده" : "خوانش متوسط، ممکن است جا افتاده باشد"}، خط ${line.line}: «${line.text}»`,
		sources: [lineSource(page, line), imageSource(page)]
	};
}
var MOOD = /احساس|صبر|عصب|استراحت|حجم|جسم|طلا|کنترل/;
var STOP = /* @__PURE__ */ new Set([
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
	"کم"
]);
function sideFa(raw) {
	if (/long/i.test(raw)) return "لانگ";
	if (/short/i.test(raw)) return "شورت";
	return raw;
}
function trimNum$1(n) {
	return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}
function sideBars(pages) {
	const bars = [];
	for (const page of pages) for (const check of sideChecks(page)) {
		if (!/n\.p|net profit/i.test(check.column)) continue;
		for (const part of check.parts) {
			if (part.parsed == null || part.uncertain) continue;
			bars.push({
				name: `${page.day} ${sideFa(part.side)}`,
				v: part.parsed
			});
		}
	}
	return bars;
}
function behaviorClaims(db) {
	const claims = [];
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
				sources: [pageSource(page)]
			});
			const long = known.find((p) => /long/i.test(p.side));
			const short = known.find((p) => /short/i.test(p.side));
			if (long?.parsed != null && short?.parsed != null) {
				const bothNeg = long.parsed < 0 && short.parsed < 0;
				const bothPos = long.parsed > 0 && short.parsed > 0;
				const bigger = Math.abs(long.parsed) >= Math.abs(short.parsed) ? "لانگ" : "شورت";
				claims.push({
					tag: "analysis",
					text: bothNeg ? `${page.dateLabel}: هر دو جهت منفی‌اند. این جمعِ ثبت‌شدهٔ دو ردیف است، نه جهت بازار.` : bothPos ? `${page.dateLabel}: هر دو جهت مثبت‌اند و ${bigger} عدد بزرگ‌تری دارد. اختلاف دو خانه است، نه گرایش بازار.` : `${page.dateLabel}: یک جهت مثبت و یکی منفی است. بازار از این دو خانه خوانده نمی‌شود.`,
					sources: [pageSource(page)]
				});
			}
			const others = positiveNetCells([page]).concat(negativeNetCells([page])).filter((d) => d.table.id !== check.table.id && d.parsed != null);
			const clash = others.filter((d) => Math.abs((d.parsed ?? 0) - check.partSum) > .05);
			const agree = others.filter((d) => Math.abs((d.parsed ?? 0) - check.partSum) <= .05);
			if (clash.length || agree.length) {
				const bits = [`جمع ردیف‌ها ${trimNum$1(check.partSum)} است.`];
				if (agree.length) bits.push(`با ${agree.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} می‌خواند.`);
				if (clash.length) bits.push(`با ${clash.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} یکی نیست.`);
				claims.push({
					tag: "analysis",
					text: `${page.dateLabel}: ${bits.join(" ")} هیچ عددی اصلاح نمی‌شود.`,
					sources: [pageSource(page), ...others.map((d) => d.source)]
				});
			}
		}
		const tension = winrateTension(page);
		if (tension) {
			const recorded = Number(String(tension.recorded).replace(",", "."));
			const close = Number.isFinite(recorded) && Math.abs(recorded - tension.computed) < 1;
			claims.push({
				tag: "analysis",
				text: close ? `${page.dateLabel}: وین‌ریت ${tension.recorded} با ${tension.wins} برد از ${tension.total} تقریباً یکی است.` : `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} است. از جدول جهت‌ها ${tension.wins} برد از ${tension.total} می‌شود حدود ${tension.computed.toFixed(2)}٪. هر دو ثبت می‌مانند.`,
				sources: [pageSource(page)]
			});
		}
	}
	const seenWord = /* @__PURE__ */ new Map();
	for (const page of pages) for (const line of reliableNotes(page)) {
		if (MOOD.test(line.text ?? "")) claims.push(quoteClaim(page, line));
		for (const word of line.text?.split(/[\s.،]+/) ?? []) {
			const token = word.replace(/[^\u0600-\u06FF]/g, "");
			if (token.length < 3 || STOP.has(token)) continue;
			const bag = seenWord.get(token) ?? /* @__PURE__ */ new Set();
			bag.add(page.id);
			seenWord.set(token, bag);
		}
	}
	const shared = [...seenWord.entries()].filter(([, pagesHit]) => pagesHit.size >= 2);
	if (pages.length >= 2) claims.push(shared.length ? {
		tag: "analysis",
		text: `واژه‌هایی که در یادداشت قابل‌نقل هر دو روز آمده: ${shared.map(([word]) => word).join("، ")}. تکرار واژه الگو است، نه علت سود یا ضرر.`,
		sources: pages.map(pageSource)
	} : {
		tag: "unknown",
		text: "واژهٔ مشترکی در یادداشت‌های قابل‌نقل هر دو روز نیست. الگوی تکرارشوندهٔ بین‌روزی ثبت نشده.",
		sources: pages.map(pageSource)
	});
	const broken = db.trades.filter((t) => t.respectedStop === false);
	const kept = db.trades.filter((t) => t.respectedStop === true);
	if (!db.trades.length) claims.push({
		tag: "unknown",
		text: "انضباط حد ضرر از روی عکس سنجیده نمی‌شود. معاملهٔ تکی در برگه نیست؛ اگر اضافه کنید، همین‌جا شمرده می‌شود.",
		sources: pages.map(pageSource)
	});
	else claims.push({
		tag: "recorded",
		text: `از ${db.trades.length} معاملهٔ افزوده‌شده، ${broken.length} مورد حد ضرر را رعایت نکرده و ${kept.length} مورد رعایت کرده. بقیه فیلد خالی دارند.`,
		sources: db.trades.map((t) => ({
			type: "trade",
			id: t.id,
			label: t.symbol,
			pageId: t.pageId ?? void 0
		}))
	});
	claims.push({
		tag: "unknown",
		text: "قیمت بازار، سشن، حجم بازار و اندیکاتور در این دو برگ نیست و ساخته نمی‌شود.",
		sources: pages.map(imageSource)
	});
	return claims;
}
var FA = "۰۱۲۳۴۵۶۷۸۹";
function normalizeQuery(input) {
	return input.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim().toLowerCase();
}
function dbOf(db) {
	return {
		pages: db.pages.length ? db.pages : pages,
		trades: db.trades,
		notes: db.notes
	};
}
function extractDays(q, pages) {
	const found = /* @__PURE__ */ new Set();
	for (const match of q.matchAll(/روز\s*(\d{1,2})/g)) found.add(Number(match[1]));
	for (const page of pages) if (new RegExp(`(?:^|\\s)${page.day}(?:\\s|$)`).test(q)) found.add(page.day);
	return [...found];
}
function scopePages(db, days) {
	return pagesMatchingDays(db, days);
}
function sortClaims(claims) {
	const order = {
		recorded: 0,
		reading: 1,
		analysis: 2,
		unknown: 3
	};
	return [...claims].sort((a, b) => order[a.tag] - order[b.tag]);
}
function has(q, pattern) {
	return pattern.test(q);
}
function runLocalAgent(raw, incoming, memory) {
	const db = dbOf(incoming);
	const q = normalizeQuery(raw);
	const steps = [];
	const claims = [];
	const days = extractDays(q, db.pages);
	const scope = scopePages(db, days);
	steps.push({
		tool: "list_pages",
		detail: db.pages.map((p) => p.dateLabel).join(" · ")
	});
	if (!q) return finish("چیزی برای جست‌وجو نبود", steps, [{
		tag: "unknown",
		text: "متنی نوشته نشده.",
		sources: []
	}]);
	const pending = mutation(q, db, scope);
	if (has(q, /حذف|یادداشت کن|ثبت کن|اضافه کن/)) {
		if (pending) {
			steps.push({
				tool: "propose_change",
				detail: pending.summary
			});
			return {
				title: "قبل از تغییر، تأیید لازم است",
				steps,
				claims: [{
					tag: "unknown",
					text: "هنوز چیزی در ژورنال عوض نشده. اگر تأیید کنید، فقط همان یادداشت ثبت یا حذف می‌شود.",
					sources: []
				}],
				pending,
				mode: "journal",
				memoryNote: null,
				notice: null
			};
		}
		return finish("تغییری انجام نشد", steps, [{
			tag: "unknown",
			text: "برای یادداشت، متن را بعد از «یادداشت کن» بنویسید. برای حذف، اول باید یادداشتی ثبت شده باشد.",
			sources: []
		}]);
	}
	if (has(q, /هفته/)) {
		steps.push({
			tool: "resolve_week",
			detail: "برچسب هفته در برگه‌ها نیست"
		});
		claims.push({
			tag: "unknown",
			text: "در این پرونده هفته ثبت نشده. برگه‌ها روز ۱۲ و روز ۱۳ از ماه ۹ سال ۲۳ هستند. آن‌ها را به‌جای هفتهٔ پنجم یا ششم حساب نمی‌کنم.",
			sources: db.pages.map(pageSource)
		});
	}
	const wantLoss = has(q, /ضرر|زیان/) || has(q, /باخت/) && !has(q, /برد و باخت|بردوباخت/);
	const wantPsych = has(q, /روان|احساس|صبر|عصب|حال/);
	const wantReport = has(q, /گزارش|عملکرد|خلاصه|این ماه/);
	const wantStop = has(q, /حد ?ضرر|استاپ|stop/);
	const wantBehavior = has(q, /رفتار|سشن|بازار|الگو|انضباط/);
	const wantImage = has(q, /عکس|تصویر|یادداشت|دست‌?خط/);
	const wantMetric = metricPattern(q);
	const wantMood = wantPsych || has(q, /مقایسه/) && !wantMetric && !wantStop;
	const plainDayReview = has(q, /بررسی|ببین/) && !wantMetric && !wantStop && !wantReport && !wantMood && !wantLoss;
	if (wantMetric) {
		steps.push({
			tool: "find_label",
			detail: wantMetric.label
		});
		const found = findByLabel(scope, wantMetric.re);
		if (!found.length) claims.push({
			tag: "unknown",
			text: `برچسبی شبیه «${wantMetric.label}» در محدودهٔ جست‌وجو پیدا نشد.`,
			sources: scope.map(pageSource)
		});
		for (const cell of found) citeValue(claims, cell);
		if (wantMetric.label === "winrate") for (const page of scope) pushWinrate(claims, steps, page);
	}
	if (wantLoss && !wantStop && !wantMetric || plainDayReview) diagnose(claims, steps, scope, db);
	if (wantMood) compareMood(claims, steps, scope, db.pages);
	if (wantReport || has(q, /عملکرد/)) report(claims, steps, scope);
	if (wantStop) stops(claims, steps, db, scope);
	if (wantBehavior) {
		steps.push({
			tool: "behavior",
			detail: "جهت، وین‌ریت، یادداشت، حد ضرر؛ بدون قیمت بازار"
		});
		claims.push(...behaviorClaims({
			...db,
			pages: scope
		}));
	}
	if (wantImage || wantLoss && claims.some((c) => c.tag === "unknown")) openSources(claims, steps, scope);
	if (!claims.length) {
		const hits = searchComments(scope, raw.trim());
		steps.push({
			tool: "search_text",
			detail: hits.length ? `${hits.length} خط` : "در متنِ خوانده‌شده نبود"
		});
		if (hits.length) for (const hit of hits) claims.push(quoteClaim(hit.page, hit.line));
		else overview(claims, scope);
	}
	const memoryNote = scope.length === 1 ? `آخرین تمرکز: ${scope[0].dateLabel}` : null;
	if (memory.length && has(q, /حافظه|قبلا|همین|ادامه/)) claims.push({
		tag: "analysis",
		text: `حافظهٔ این گفتگو: ${memory.slice(-4).join(" | ")}`,
		sources: []
	});
	return finish(days.length ? scope.map((p) => `روز ${p.day}`).join(" و ") : "جست‌وجوی ژورنال", steps, claims, memoryNote);
}
function finish(title, steps, claims, memoryNote = null) {
	return {
		title,
		steps,
		claims: sortClaims(dedupe(claims)),
		pending: null,
		mode: "journal",
		memoryNote,
		notice: null
	};
}
function dedupe(claims) {
	const seen = /* @__PURE__ */ new Set();
	return claims.filter((c) => {
		const key = `${c.tag}:${c.text}`;
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
}
function citeValue(claims, cell) {
	if (cell.cell.kind === "blank" || cell.cell.raw === "") {
		claims.push({
			tag: "recorded",
			text: `${cell.page.dateLabel}، ستون ${cell.label ?? "بدون برچسب"} خالی است. عددی نوشته نشده.`,
			sources: [cell.source]
		});
		return;
	}
	if (cell.cell.uncertain) {
		claims.push({
			tag: "reading",
			text: `${cell.page.dateLabel}، کنار ${cell.label ?? "بدون برچسب"} نوشته شده «${cell.cell.raw}». ${cell.cell.uncertain}`,
			sources: [cell.source, imageSource(cell.page)]
		});
		return;
	}
	claims.push({
		tag: "recorded",
		text: `${cell.page.dateLabel}، ${cell.label ?? "خانهٔ بدون برچسب"}: ${cell.cell.raw}`,
		sources: [cell.source]
	});
}
function diagnose(claims, steps, scope, db) {
	const neg = negativeNetCells(scope);
	const pos = positiveNetCells(scope);
	steps.push({
		tool: "find_negative_net",
		detail: `${neg.length} خانهٔ سود/زیان منفی، ${pos.length} خانهٔ مثبت`
	});
	if (!neg.length && !pos.length) claims.push({
		tag: "unknown",
		text: "در این محدوده خانه‌ای با برچسب PNL یا Net Profit یا N.P که بشود آن را عدد دانست پیدا نشد.",
		sources: scope.map(pageSource)
	});
	for (const cell of pos) citeValue(claims, cell);
	for (const cell of neg) citeValue(claims, cell);
	if (pos.length && neg.length) claims.push({
		tag: "analysis",
		text: "هم عدد مثبت و هم عدد منفی با برچسب سود یا زیان ثبت شده. یکی را به‌عنوان رقم نهایی روز انتخاب نمی‌کنم.",
		sources: [...pos, ...neg].map((cell) => cell.source)
	});
	for (const page of scope) {
		pushChecks(claims, steps, page);
		const causal = reliableNotes(page).filter((line) => /چون|دلیل|علت|به‌خاطر|بخاطر|باعث/.test(line.text ?? ""));
		steps.push({
			tool: "read_comments",
			detail: `${page.dateLabel}: ${reliableNotes(page).length} خط قابل‌نقل، ${causal.length} خط با واژهٔ علت`
		});
		for (const line of reliableNotes(page)) claims.push(quoteClaim(page, line));
		for (const line of questions(page)) claims.push({
			tag: line.confidence === "high" ? "recorded" : "reading",
			text: `سؤال نوشته‌شده روی خط ${line.line}، نه یک رویداد: «${line.text}»`,
			sources: [lineSource(page, line)]
		});
		for (const line of markers(page)) {
			const rest = page.comments.find((c) => c.line === line.line && c.role === "note");
			claims.push({
				tag: "recorded",
				text: `خط ${line.line} عنوان «${line.text}» دارد${rest && !rest.text ? "، ولی جملهٔ زیرش با اطمینان خوانده نشده و نقل نمی‌شود." : "."}`,
				sources: [lineSource(page, line), imageSource(page)]
			});
		}
		if (!causal.length) claims.push({
			tag: "unknown",
			text: `${page.dateLabel}: در خط‌هایی که مطمئن یا نیمه‌مطمئن خوانده شد، جمله‌ای با «چون / دلیل / باعث» نیست. علت ضرر یا سود را از پیش خودم نمی‌سازم.`,
			sources: [pageSource(page), imageSource(page)]
		});
		const crossed = scribbles(page);
		if (crossed.length) claims.push({
			tag: "recorded",
			text: `${page.dateLabel}: ${crossed.length} بخش خط‌خورده است و متن زیرش خوانده نمی‌شود.`,
			sources: crossed.map((line) => lineSource(page, line))
		});
		const missed = unreadNotes(page);
		if (missed.length) claims.push({
			tag: "unknown",
			text: `${page.dateLabel}: ${missed.length} خط یادداشت روی عکس هست، ولی خوانش مطمئنی از آن‌ها ذخیره نشده. برای همان خط‌ها به عکس برگه نگاه کنید.`,
			sources: [imageSource(page), ...missed.slice(0, 3).map((line) => lineSource(page, line))]
		});
	}
	const userNotes = db.notes.filter((n) => scope.some((p) => p.id === n.pageId));
	if (userNotes.length) {
		steps.push({
			tool: "search_notes",
			detail: `${userNotes.length} یادداشت تأییدشده`
		});
		for (const note of userNotes) claims.push({
			tag: "recorded",
			text: `یادداشت تأییدشده: ${note.body}`,
			sources: [{
				type: "note",
				id: note.id,
				label: "یادداشت",
				pageId: note.pageId ?? void 0
			}]
		});
	}
}
function pushChecks(claims, steps, page) {
	const checks = sideChecks(page).filter((c) => c.partSum != null);
	steps.push({
		tool: "consistency",
		detail: `${page.dateLabel}: ${checks.length} جمع ستونی`
	});
	const matchedCols = [];
	for (const check of checks) {
		if (check.partSum == null) continue;
		const sideText = check.parts.map((p) => `${p.side} ${p.raw || "خالی"}`).join("، ");
		if (check.matched === true) matchedCols.push(check.column);
		if (check.matched === false) claims.push({
			tag: "analysis",
			text: `${page.dateLabel}، ستون «${check.column}»: جمع ردیف‌ها ${trimNum(check.partSum)} است و با عدد سرستون (${check.headerNumbers.join(" و ")}) یکی نیست. هر دو ثبت می‌مانند.`,
			sources: [pageSource(page)]
		});
		if (check.matched == null && /n\.p|net profit/i.test(check.column)) {
			const others = positiveNetCells([page]).concat(negativeNetCells([page])).filter((d) => d.table.id !== check.table.id && d.parsed != null);
			const clash = others.filter((d) => Math.abs((d.parsed ?? 0) - (check.partSum ?? 0)) > .05);
			const agree = others.filter((d) => Math.abs((d.parsed ?? 0) - (check.partSum ?? 0)) <= .05);
			if (clash.length || agree.length) {
				const bits = [`${page.dateLabel}: جمع ردیف‌های ${check.column} برابر ${trimNum(check.partSum)} است (${sideText}).`];
				if (agree.length) bits.push(`با ${agree.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} می‌خواند.`);
				if (clash.length) bits.push(`با ${clash.map((d) => `${d.label} ${d.cell.raw}`).join(" و ")} یکی نیست.`);
				claims.push({
					tag: "analysis",
					text: bits.join(" "),
					sources: [pageSource(page), ...others.map((d) => d.source)]
				});
			}
		}
	}
	if (matchedCols.length) claims.push({
		tag: "analysis",
		text: `${page.dateLabel}: جمع لانگ و شورت با سرستون این ستون‌ها می‌خواند: ${matchedCols.join("، ")}.`,
		sources: [pageSource(page)]
	});
	pushWinrate(claims, steps, page);
}
function pushWinrate(claims, steps, page) {
	const tension = winrateTension(page);
	if (!tension) return;
	steps.push({
		tool: "winrate_check",
		detail: `${page.dateLabel}: ${tension.wins}/${tension.total}`
	});
	const computed = tension.computed.toFixed(2);
	const recorded = Number(String(tension.recorded).replace(",", "."));
	const close = Number.isFinite(recorded) && Math.abs(recorded - tension.computed) < 1;
	claims.push({
		tag: "analysis",
		text: close ? `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} با ${tension.wins} برد از ${tension.total} معامله تقریباً یکی است.` : `${page.dateLabel}: وین‌ریت نوشته‌شده ${tension.recorded} است. از جدول جهت‌ها ${tension.wins} برد از ${tension.total} می‌شود حدود ${computed}٪. این دو ثبت با هم نمی‌خوانند؛ هیچ‌کدام را اصلاح نمی‌کنم.`,
		sources: [pageSource(page)]
	});
}
function compareMood(claims, steps, scope, all) {
	const pages = scope.length >= 2 ? scope : all;
	steps.push({
		tool: "compare_notes",
		detail: pages.map((p) => p.dateLabel).join(" در برابر ")
	});
	if (pages.length < 2) claims.push({
		tag: "unknown",
		text: "برای مقایسه حداقل دو روز لازم است. در پرونده فقط همین برگه‌ها هستند.",
		sources: pages.map(pageSource)
	});
	for (const page of pages) {
		const notes = reliableNotes(page);
		if (!notes.length) {
			claims.push({
				tag: "unknown",
				text: `${page.dateLabel}: یادداشت قابل‌نقل برای مقایسهٔ حال روانی نیست.`,
				sources: [imageSource(page)]
			});
			continue;
		}
		for (const line of notes) claims.push(quoteClaim(page, line));
	}
	claims.push({
		tag: "analysis",
		text: "تفاوت حال را فقط با همین واژه‌های خوانده‌شده می‌شود دید. این مقایسه تشخیص روان‌شناختی نیست و علت عددهای جدول هم نیست، مگر جایی که خود جمله علت را گفته باشد.",
		sources: pages.map(imageSource)
	});
}
function report(claims, steps, scope) {
	steps.push({
		tool: "period_report",
		detail: `پوشش: ${scope.map((p) => `روز ${p.day}`).join("، ")} از ماه ۹ سال ۲۳`
	});
	claims.push({
		tag: "recorded",
		text: `پوشش پرونده فقط ${scope.map((p) => p.dateLabel).join(" و ")} است. روزهای دیگر این ماه اینجا نیستند و صفر فرض نمی‌شوند.`,
		sources: scope.map(pageSource)
	});
	for (const page of scope) {
		const cells = findByLabel([page], /pnl|net profit|n\.p|winrate|p\.factor|p\.f|in bl|out bl/i).filter((c) => !c.cell.uncertain && c.cell.kind === "value" && c.cell.raw);
		for (const cell of cells) citeValue(claims, cell);
		pushChecks(claims, steps, page);
	}
}
function stops(claims, steps, db, scope) {
	const broken = tradesFor(db, { respectedStop: false });
	const missing = tradesFor(db, { respectedStop: "missing" });
	const kept = tradesFor(db, { respectedStop: true });
	steps.push({
		tool: "search_trades",
		detail: `تخلف ${broken.length}، رعایت‌شده ${kept.length}، ثبت‌نشده ${missing.length}، کل ${db.trades.length}`
	});
	const word = searchComments(scope, "حد");
	if (!db.trades.length) claims.push({
		tag: "unknown",
		text: "معاملهٔ تکی با فیلد حد ضرر در ژورنال نیست. برگه‌ها فقط جمع روز را دارند. از روی جمع نمی‌شود گفت کدام معامله حد ضرر را رد کرده.",
		sources: scope.map(pageSource)
	});
	for (const trade of broken) claims.push({
		tag: "recorded",
		text: `${trade.symbol} ${trade.side}: فیلد رعایت حد ضرر = خیر.${trade.recordedReason ? ` دلیل ثبت‌شده: ${trade.recordedReason}` : " دلیل ثبت‌شده خالی است."}`,
		sources: [{
			type: "trade",
			id: trade.id,
			label: trade.symbol,
			pageId: trade.pageId ?? void 0
		}]
	});
	if (db.trades.length && !broken.length) claims.push({
		tag: "recorded",
		text: "میان معامله‌های ثبت‌شده، موردی با «حد ضرر رعایت نشده» نیست.",
		sources: []
	});
	if (!word.length) claims.push({
		tag: "unknown",
		text: "عبارت حد ضرر در خط‌های خوانده‌شدهٔ این برگه‌ها پیدا نشد.",
		sources: scope.map(imageSource)
	});
}
function openSources(claims, steps, scope) {
	steps.push({
		tool: "read_image",
		detail: scope.map((p) => p.image).join(" ")
	});
	for (const page of scope) {
		const unread = unreadNotes(page).length + scribbles(page).length;
		claims.push({
			tag: "recorded",
			text: `عکس اصلی ${page.dateLabel} در پرونده است. ${unread ? `${unread} قسمت از یادداشت یا خط‌خورده بدون متنِ مطمئن مانده.` : "یادداشت قابل‌نقل جدا ذخیره شده."}`,
			sources: [imageSource(page)]
		});
	}
}
function overview(claims, scope) {
	claims.push({
		tag: "recorded",
		text: `پرونده ${scope.map((p) => p.dateLabel).join(" و ")} را دارد. سؤال را مشخص‌تر بپرسید: ضرر روز، مقایسهٔ یادداشت‌ها، گزارش، یا حد ضرر.`,
		sources: scope.map(pageSource)
	});
}
function metricPattern(q) {
	if (has(q, /وین\s*ریت|winrate|درصد برد/)) return {
		label: "winrate",
		re: /^winrate$/i
	};
	if (has(q, /پی ?ان ?ال|\bpnl\b/)) return {
		label: "PNL",
		re: /^pnl$/i
	};
	if (has(q, /سود خالص|نت پروفیت|net profit/)) return {
		label: "Net Profit",
		re: /net profit|n\.p/i
	};
	if (has(q, /ضریب|پروفیت فاکتور|profit factor/)) return {
		label: "P.Factor",
		re: /p\.factor|p\.f/i
	};
	if (has(q, /دراودان|افت/)) return {
		label: "drawdown",
		re: /d\.d|b\.d/i
	};
	return null;
}
function mutation(q, db, scope) {
	const id = `chg-${Date.now()}`;
	if (has(q, /حذف/)) {
		const note = [...db.notes].reverse()[0];
		if (!note) return null;
		return {
			id,
			op: "delete_note",
			noteId: note.id,
			summary: `حذف یادداشت: ${note.body.slice(0, 80)}`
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
			summary: `افزودن یادداشت روی ${scope[0]?.dateLabel ?? "برگه"}: ${body.slice(0, 80)}`
		};
	}
	return null;
}
function trimNum(n) {
	return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var agentStep = createServerFn({ method: "POST" }).validator((input) => {
	return {
		messages: Array.isArray(input?.messages) ? input.messages.slice(-16) : [],
		round: input?.round ?? 0
	};
}).handler(createSsrRpc("f52f2880f633bdd5b9104ff346ca1e3a8512c8afc85d48f0b6574c14594a2147"));
function runTool(name, rawArgs, db) {
	let args = {};
	try {
		args = rawArgs ? JSON.parse(rawArgs) : {};
	} catch {
		return {
			output: { error: "آرگومان ابزار JSON نیست" },
			pending: null,
			memory: null
		};
	}
	const dayNum = Number(args.day);
	const day = args.day == null || args.day === "" || !Number.isFinite(dayNum) ? void 0 : dayNum;
	const pages = pagesMatchingDays(db, day != null ? [day] : []);
	const page = day != null ? pages[0] : void 0;
	if (name === "list_pages") return {
		output: db.pages.map((p) => ({
			id: p.id,
			dateLabel: p.dateLabel,
			day: p.day,
			month: p.month,
			year: p.year,
			image: p.image
		})),
		pending: null,
		memory: null
	};
	if (name === "get_page") {
		if (!page) return {
			output: { error: "شماره روز لازم است" },
			pending: null,
			memory: null
		};
		const values = page.tables.flatMap((table) => table.rows.flatMap((row, r) => row.map((cell, c) => ({
			id: `${page.id}:${table.id}:${r}:${c}`,
			table: table.title,
			raw: cell.raw,
			kind: cell.kind,
			uncertain: cell.uncertain ?? null
		}))));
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
					text: l.text
				})),
				questions: questions(page, "low").filter((l) => l.text).map((l) => ({
					id: l.id,
					line: l.line,
					confidence: l.confidence,
					text: l.text
				})),
				scribbles: scribbles(page).map((l) => ({
					id: l.id,
					line: l.line
				})),
				unreadLineCount: unreadNotes(page).length,
				userNotes: db.notes.filter((n) => n.pageId === page.id).map((n) => ({
					id: n.id,
					body: n.body
				}))
			},
			pending: null,
			memory: null
		};
	}
	if (name === "net_figures") return {
		output: {
			negative: negativeNetCells(pages).map(slim),
			positive: positiveNetCells(pages).map(slim)
		},
		pending: null,
		memory: null
	};
	if (name === "consistency" && page) return {
		output: {
			sides: sideChecks(page).map((c) => ({
				column: c.column,
				sum: c.partSum,
				headerNumbers: c.headerNumbers,
				matched: c.matched,
				parts: c.parts
			})),
			winrate: winrateTension(page)
		},
		pending: null,
		memory: null
	};
	if (name === "behavior") return {
		output: behaviorClaims({
			...db,
			pages
		}).map((c) => ({
			tag: c.tag,
			text: c.text,
			sources: c.sources
		})),
		pending: null,
		memory: null
	};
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
			memory: null
		};
	}
	if (name === "search_trades") {
		const list = tradesFor(db, {
			respectedStop: args.respectedStop === true || args.respectedStop === "true" ? true : args.respectedStop === false || args.respectedStop === "false" ? false : args.respectedStop === "missing" ? "missing" : void 0,
			day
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
					pageId: t.pageId
				}))
			},
			pending: null,
			memory: null
		};
	}
	if (name === "update_memory") {
		const note = String(args.note ?? "").slice(0, 200);
		return {
			output: {
				saved: Boolean(note),
				note
			},
			pending: null,
			memory: note || null
		};
	}
	if (name === "propose_change") {
		const op = args.op === "delete_note" ? "delete_note" : "add_note";
		const pending = {
			id: `chg-${Date.now()}`,
			op,
			summary: String(args.summary ?? "تغییر یادداشت"),
			pageId: typeof args.pageId === "string" ? args.pageId : page?.id,
			body: typeof args.body === "string" ? args.body : void 0,
			noteId: typeof args.noteId === "string" ? args.noteId : void 0
		};
		return {
			output: {
				status: "waiting_for_user_confirmation",
				pending
			},
			pending,
			memory: null
		};
	}
	return {
		output: { error: `ابزار ناشناخته: ${name}` },
		pending: null,
		memory: null
	};
}
function slim(d) {
	return {
		page: d.page.dateLabel,
		label: d.label,
		raw: d.cell.raw,
		uncertain: d.cell.uncertain ?? null,
		sourceId: d.source.id
	};
}
var modelDown = false;
var NOTICE = "مدل زبانی الان در دسترس نیست. این پاسخ از جست‌وجوی خود برگه‌ها ساخته شده و عددی به آن اضافه نشده.";
async function askJournal(text, db, memory, prior) {
	if (!modelDown) try {
		const modeled = await modelLoop(text, db, memory, prior);
		if (modeled) return modeled;
	} catch {
		modelDown = true;
	}
	const local = runLocalAgent(text, db, memory);
	return modelDown ? {
		...local,
		notice: NOTICE
	} : local;
}
async function modelLoop(text, db, memory, prior) {
	const messages = [];
	if (memory.length) messages.push({
		role: "user",
		content: `حافظهٔ گفتگو، نه واقعیت تازه: ${memory.slice(-6).join(" | ")}`
	});
	for (const turn of prior.slice(-4)) {
		messages.push({
			role: "user",
			content: turn.user
		});
		messages.push({
			role: "assistant",
			content: turn.title
		});
	}
	messages.push({
		role: "user",
		content: text
	});
	const steps = [];
	const evidence = [];
	for (let round = 0; round < 5; round += 1) {
		const step = await agentStep({ data: {
			messages,
			round
		} });
		if (!step.ok) {
			if (step.unavailable) {
				modelDown = true;
				return null;
			}
			return null;
		}
		if (step.kind === "text") {
			if (!steps.length) return null;
			return {
				title: "جمع‌بندی مدل",
				steps,
				claims: [{
					tag: "analysis",
					text: step.content || "مدل متنی نداد.",
					sources: []
				}],
				pending: null,
				mode: "model",
				memoryNote: null,
				notice: null
			};
		}
		messages.push(step.assistant);
		for (const call of step.toolCalls) {
			if (call.name === "submit_answer") {
				const parsed = parseAnswer(call.arguments);
				const claims = ground(parsed.claims, evidence.join("\n"));
				return {
					title: parsed.title,
					steps,
					claims,
					pending: null,
					mode: "model",
					memoryNote: null,
					notice: null
				};
			}
			const ran = runTool(call.name, call.arguments, db);
			const packed = JSON.stringify(ran.output).slice(0, 6e3);
			evidence.push(packed);
			steps.push({
				tool: call.name,
				detail: preview(packed)
			});
			if (ran.pending) {
				messages.push({
					role: "tool",
					tool_call_id: call.id,
					content: packed
				});
				return {
					title: "قبل از تغییر، تأیید لازم است",
					steps,
					claims: [{
						tag: "unknown",
						text: "مدل تغییر را پیشنهاد کرد ولی اعمال نشد.",
						sources: []
					}],
					pending: ran.pending,
					mode: "model",
					memoryNote: ran.memory,
					notice: null
				};
			}
			messages.push({
				role: "tool",
				tool_call_id: call.id,
				content: packed
			});
		}
	}
	return {
		title: "جست‌وجو ناتمام ماند",
		steps,
		claims: [{
			tag: "unknown",
			text: "مدل تا سقف مراحل به پاسخ نهایی نرسید. یافته‌های ابزار در ردپا هست؛ علت اضافه‌ای ساخته نشده.",
			sources: []
		}],
		pending: null,
		mode: "model",
		memoryNote: null,
		notice: null
	};
}
function parseAnswer(raw) {
	try {
		const data = JSON.parse(raw);
		const claims = Array.isArray(data.claims) ? data.claims.filter((c) => c && typeof c.text === "string").map((c) => ({
			tag: [
				"recorded",
				"reading",
				"analysis",
				"unknown"
			].includes(c.tag) ? c.tag : "analysis",
			text: c.text,
			sources: Array.isArray(c.sources) ? c.sources.map(cleanSource) : []
		})) : [];
		return {
			title: data.title || "جمع‌بندی",
			claims
		};
	} catch {
		return {
			title: "جمع‌بندی",
			claims: [{
				tag: "analysis",
				text: raw.slice(0, 800),
				sources: []
			}]
		};
	}
}
function cleanSource(s) {
	return {
		type: s?.type || "page",
		id: String(s?.id ?? ""),
		label: String(s?.label ?? "منبع"),
		pageId: s?.pageId,
		lineId: s?.lineId
	};
}
function ground(claims, evidence) {
	const extra = [];
	for (const claim of claims) {
		if (claim.tag === "unknown") continue;
		const nums = claim.text.match(/\d+(?:[.,]\d+)?/g) ?? [];
		for (const num of nums) {
			const plain = num.replace(",", ".");
			if (!evidence.includes(num) && !evidence.includes(plain)) extra.push({
				tag: "unknown",
				text: `عدد ${num} در خروجی ابزارهای این نوبت نبود. آن را واقعیت ثبت‌شده حساب نکنید.`,
				sources: []
			});
		}
	}
	return [...claims, ...extra];
}
function preview(packed) {
	return packed.length > 180 ? `${packed.slice(0, 180)}…` : packed;
}
var PROMPTS = [
	"روز ۱۳ را بررسی کن و بگو ضرر کجا ثبت شده و دلیلش چیست.",
	"اگر دلیل در یادداشت روشن نیست، عکس و خط‌های خوانده‌نشده را جدا کن.",
	"حال روز ۱۲ را با روز ۱۳ فقط بر اساس متن خوانده‌شده مقایسه کن.",
	"گزارش عملکرد همین برگه‌ها را بساز.",
	"معامله‌هایی که حد ضرر را رعایت نکرده‌اند پیدا کن.",
	"وین‌ریت روز ۱۲ را با تعداد برد و باخت همان برگه مقایسه کن.",
	"هفته ششم را بررسی کن و بگو چرا ضرر کردیم.",
	"رفتار این دو روز را بگو. قیمت بازار را حدس نزن."
];
var TAG = {
	recorded: "ثبت‌شده",
	reading: "خوانش دست‌خط",
	analysis: "تحلیل",
	unknown: "نامشخص"
};
function Desk() {
	const journal = useJournal();
	const [pane, setPane] = (0, import_react.useState)("sheet");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [voiceHint, setVoiceHint] = (0, import_react.useState)("");
	const [listening, setListening] = (0, import_react.useState)(false);
	const [noteBody, setNoteBody] = (0, import_react.useState)("");
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		useJournal.persist.rehydrate();
	}, []);
	const page = pages.find((p) => p.id === journal.focusPageId) ?? pages[0];
	const db = {
		pages,
		trades: journal.trades,
		notes: journal.notes
	};
	const bars = sideBars(pages);
	const behavior = behaviorClaims(db);
	(0, import_react.useEffect)(() => {
		if (!journal.focusLineId) return;
		document.getElementById(`line-${journal.focusLineId}`)?.scrollIntoView({ block: "center" });
	}, [journal.focusLineId, page.id]);
	async function send(text) {
		const q = text.trim();
		if (!q || busy) return;
		setDraft("");
		setBusy(true);
		setPane("agent");
		journal.push({
			id: `u-${Date.now()}`,
			role: "user",
			text: q
		});
		const prior = journal.thread.filter((t) => t.role === "user" || t.answer).slice(-8).reduce((acc, turn, i, arr) => {
			if (turn.role === "user") {
				const next = arr[i + 1];
				acc.push({
					user: turn.text,
					title: next?.answer?.title ?? ""
				});
			}
			return acc;
		}, []);
		try {
			const answer = await askJournal(q, db, journal.memory, prior);
			journal.remember(answer.memoryNote);
			journal.push({
				id: `a-${Date.now()}`,
				role: "agent",
				text: answer.title,
				answer
			});
		} finally {
			setBusy(false);
		}
	}
	function openSource(source) {
		if (source.pageId) journal.setFocus(source.pageId, source.lineId ?? null);
		if (source.type === "cell") {
			const id = `cell-${source.id.replaceAll(":", "-")}`;
			requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
		}
		setPane("sheet");
	}
	function confirmPending() {
		const change = [...journal.thread].reverse().find((t) => t.answer?.pending)?.answer?.pending;
		if (!change) return;
		if (change.op === "add_note" && change.body) journal.addNote({
			id: `note-${Date.now()}`,
			pageId: change.pageId ?? page.id,
			tradeId: null,
			body: change.body,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		if (change.op === "delete_note" && change.noteId) journal.deleteNote(change.noteId);
		journal.clearPending();
		journal.push({
			id: `a-${Date.now()}`,
			role: "agent",
			text: "تغییر اعمال شد",
			answer: {
				title: "تغییر اعمال شد",
				steps: [{
					tool: "apply_change",
					detail: change.summary
				}],
				claims: [{
					tag: "recorded",
					text: change.summary,
					sources: []
				}],
				pending: null,
				mode: "journal",
				memoryNote: null,
				notice: null
			}
		});
	}
	function rejectPending() {
		journal.clearPending();
		journal.push({
			id: `a-${Date.now()}`,
			role: "agent",
			text: "تغییر رد شد",
			answer: {
				title: "تغییر رد شد",
				steps: [],
				claims: [{
					tag: "unknown",
					text: "درخواست تغییر رد شد. ژورنال دست نخورده است.",
					sources: []
				}],
				pending: null,
				mode: "journal",
				memoryNote: null,
				notice: null
			}
		});
	}
	function toggleVoice() {
		const w = window;
		const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
		if (!Ctor) {
			setVoiceHint("این مرورگر گفتار فارسی را به متن تبدیل نمی‌کند. همان متن را بنویسید.");
			return;
		}
		if (listening) return;
		const rec = new Ctor();
		rec.lang = "fa-IR";
		rec.onresult = (ev) => {
			const said = ev.results[0]?.[0]?.transcript ?? "";
			setDraft((d) => d ? `${d} ${said}` : said);
		};
		rec.onerror = () => setVoiceHint("ضبط صدا انجام نشد.");
		rec.onend = () => setListening(false);
		setListening(true);
		setVoiceHint("");
		rec.start();
	}
	function speak(text) {
		if (!window.speechSynthesis) return;
		window.speechSynthesis.cancel();
		const u = new SpeechSynthesisUtterance(text);
		u.lang = "fa-IR";
		window.speechSynthesis.speak(u);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-canvas text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "shrink-0 border-b border-line px-4 py-3 lg:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "ژورنال دست‌نویس"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-semibold tracking-tight",
						children: "نما"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-md text-sm text-muted",
						children: "دو برگ واقعی: روز ۱۲ و ۱۳، ماه ۹، سال ۲۳. عامل فقط همین خانه‌ها و خط‌های خوانده‌شده را نقل می‌کند."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[17rem_minmax(0,1fr)_22rem] ${pane === "sheet" ? "overflow-y-auto lg:overflow-hidden" : "overflow-hidden"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: `${pane === "sheet" ? "block" : "hidden"} min-h-0 border-line lg:block lg:overflow-y-auto lg:border-l`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-2 p-3",
								children: pages.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => journal.setFocus(item.id, null),
									className: `rounded-md px-3 py-3 text-right transition-colors duration-150 ${item.id === page.id ? "bg-paper text-ink-strong" : "bg-surface text-ink hover:bg-raised"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: item.dateLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `mt-1 block text-xs ${item.id === page.id ? "text-ink-strong/70" : "text-muted"}`,
										children: ["برگه ", item.pageNo]
									})]
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeForm, {
								pageId: page.id,
								onAdd: (trade) => journal.addTrade(trade)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-3 pb-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-sm text-muted underline-offset-4 hover:text-ink hover:underline",
									onClick: () => {
										if (!confirmReset) {
											setConfirmReset(true);
											return;
										}
										journal.resetJournal();
										setConfirmReset(false);
									},
									children: confirmReset ? "تأیید پاک‌کردن یادداشت‌های افزوده‌شده" : "پاک‌کردن افزوده‌ها"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: `${pane === "sheet" ? "block" : "hidden"} min-h-0 min-w-0 lg:block lg:overflow-y-auto`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageView, {
							page,
							notes: journal.notes.filter((n) => n.pageId === page.id),
							focusLineId: journal.focusLineId,
							noteBody,
							onNoteBody: setNoteBody,
							onSaveNote: () => {
								const body = noteBody.trim();
								if (!body) return;
								journal.addNote({
									id: `note-${Date.now()}`,
									pageId: page.id,
									tradeId: null,
									body,
									createdAt: (/* @__PURE__ */ new Date()).toISOString()
								});
								setNoteBody("");
							},
							bars,
							behavior,
							onSource: openSource
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: `${pane === "agent" ? "flex" : "hidden"} min-h-0 flex-1 flex-col border-line lg:flex lg:border-r`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-medium",
									children: "عامل"
								}), journal.memory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-[12rem] truncate text-xs text-faint",
									children: journal.memory.at(-1)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4",
								children: [
									journal.thread.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "دستور چندمرحله‌ای بدهید. ردپای جست‌وجو زیر هر پاسخ می‌آید. اگر دلیل روی برگه نباشد، نامشخص می‌ماند."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: PROMPTS.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busy,
											onClick: () => void send(prompt),
											className: "rounded-sm border border-line bg-surface px-3 py-2 text-right text-xs text-muted transition-colors duration-150 hover:text-ink disabled:opacity-50",
											children: prompt
										}, prompt))
									}),
									journal.thread.map((turn) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
										className: "rounded-lg bg-surface p-3",
										children: turn.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm",
											children: turn.text
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentBody, {
											turnText: turn.text,
											answer: turn.answer,
											onSource: openSource,
											onSpeak: speak
										})
									}, turn.id)),
									busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "در حال گشتن برگه‌ها…"
									}),
									journal.thread.some((t) => t.answer?.pending) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-line bg-raised p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: "این تغییر هنوز اعمال نشده"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm text-muted",
												children: [...journal.thread].reverse().find((t) => t.answer?.pending)?.answer?.pending?.summary
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: confirmPending,
													className: "rounded-sm bg-paper px-3 py-2 text-sm text-ink-strong",
													children: "تأیید"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: rejectPending,
													className: "rounded-sm border border-line px-3 py-2 text-sm",
													children: "رد"
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "shrink-0 border-t border-line p-3",
								onSubmit: (e) => {
									e.preventDefault();
									send(draft);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "sr-only",
										htmlFor: "ask",
										children: "دستور"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: "ask",
										value: draft,
										onChange: (e) => setDraft(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && !e.shiftKey) {
												e.preventDefault();
												send(draft);
											}
										},
										rows: 3,
										placeholder: "مثلاً: روز ۱۳ را ببین و بگو دلیل ضرر نوشته شده یا نه",
										className: "w-full resize-none rounded-md border border-line bg-canvas px-3 py-2 text-sm outline-none focus:border-paper"
									}),
									voiceHint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-muted",
										children: voiceHint
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: busy,
											className: "rounded-sm bg-paper px-4 py-2 text-sm font-medium text-ink-strong disabled:opacity-50",
											children: "بفرست"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: toggleVoice,
											className: "rounded-sm border border-line px-4 py-2 text-sm",
											children: listening ? "در حال شنیدن" : "صدا"
										})]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex shrink-0 border-t border-line bg-canvas lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "flex-1 py-3 text-sm",
					onClick: () => setPane("sheet"),
					children: "برگه"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "flex-1 py-3 text-sm",
					onClick: () => setPane("agent"),
					children: "عامل"
				})]
			})
		]
	});
}
function AgentBody({ turnText, answer, onSource, onSpeak }) {
	if (!answer) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm",
		children: turnText
	});
	const spoken = answer.claims.map((c) => c.text).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-medium",
					children: answer.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "shrink-0 text-xs text-muted",
					onClick: () => onSpeak(spoken),
					children: "بخوان"
				})]
			}),
			answer.notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: answer.notice
			}),
			answer.steps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-1 border-r border-line pr-3 text-xs text-faint",
				children: answer.steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted",
					children: step.tool
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block break-words",
					children: step.detail
				})] }, `${step.tool}-${i}`))
			}),
			answer.claims.map((claim, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `ml-2 inline-block rounded-sm px-1.5 py-0.5 text-xs ${claim.tag === "unknown" ? "text-loss" : claim.tag === "recorded" ? "bg-paper text-ink-strong" : "text-muted"}`,
						children: TAG[claim.tag]
					}), claim.text]
				}), claim.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1",
					children: claim.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onSource(source),
						className: "rounded-sm border border-line px-2 py-1 text-xs text-muted",
						children: source.label
					}, `${source.type}-${source.id}-${source.label}`))
				})]
			}, `${claim.tag}-${i}`))
		]
	});
}
function PageView({ page, notes, focusLineId, noteBody, onNoteBody, onSaveNote, bars, behavior, onSource }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-medium",
				children: page.dateLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "عکس اصلی منبع است. جدول زیر رونوشت خانه‌هاست، نه تفسیر."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: page.image,
				alt: page.dateLabel,
				className: "w-full rounded-lg border border-line bg-paper"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "h-44 rounded-lg bg-surface p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs text-muted",
					children: "N.P لانگ و شورت، همان عددهای جدول"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "80%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: bars,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "name",
								tick: {
									fill: "var(--color-muted)",
									fontSize: 12
								},
								axisLine: false,
								tickLine: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								tick: {
									fill: "var(--color-faint)",
									fontSize: 12
								},
								axisLine: false,
								tickLine: false,
								width: 36
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								cursor: { fill: "transparent" },
								contentStyle: {
									background: "var(--color-raised)",
									border: "1px solid var(--color-line)",
									borderRadius: 8,
									color: "var(--color-ink)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "v",
								radius: [
									4,
									4,
									0,
									0
								],
								children: bars.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: row.v < 0 ? "var(--color-loss)" : "var(--color-gain)" }, row.name))
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3 rounded-lg bg-surface p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-medium",
					children: "رفتار، از روی همین برگه‌ها"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "جهت، وین‌ریت، یادداشت و حد ضرر. قیمت بازار و سشن ساخته نمی‌شود."
				})] }), behavior.map((claim, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `ml-2 inline-block rounded-sm px-1.5 py-0.5 text-xs ${claim.tag === "unknown" ? "text-loss" : claim.tag === "recorded" ? "bg-paper text-ink-strong" : "text-muted"}`,
							children: TAG[claim.tag]
						}), claim.text]
					}), claim.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: claim.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onSource(source),
							className: "rounded-sm border border-line px-2 py-1 text-xs text-muted",
							children: source.label
						}, `${source.type}-${source.id}-${source.label}`))
					})]
				}, `${claim.tag}-${i}`))]
			}),
			page.tables.map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-x-auto rounded-lg bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 pt-3 text-sm font-medium",
					children: table.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
					className: "w-full border-collapse text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.map((row, r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
						className: "border-t border-line",
						children: row.map((cell, c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							id: `cell-${page.id}-${table.id}-${r}-${c}`,
							className: `px-3 py-2 align-top tabular-nums ${cell.kind === "label" ? "text-muted" : "text-ink"}`,
							children: [cell.raw || "—", cell.uncertain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-1 text-xs text-loss",
								children: " نامطمئن"
							}) : null]
						}, c))
					}, r)) })
				})]
			}, table.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-medium",
					children: "یادداشت روی برگه"
				}), page.comments.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: `line-${line.id}`,
					className: `rounded-md px-3 py-2 text-sm ${focusLineId === line.id ? "bg-raised" : "bg-surface"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-faint",
						children: [
							"خط ",
							line.line,
							line.role === "question" ? " · سؤال" : "",
							line.unreadable ? " · خط‌خورده" : "",
							line.confidence === "low" && !line.text ? " · خوانده نشد" : "",
							line.confidence === "medium" ? " · خوانش متوسط" : "",
							line.confidence === "high" && line.text ? " · خوانش مطمئن" : ""
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: line.text ?? (line.unreadable ? "زیر خط‌خوردگی متنی ثبت نشده." : "متن این خط در پروندهٔ قابل‌نقل نیست.")
					})]
				}, line.id))]
			}),
			notes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-medium",
				children: "یادداشت‌های تأییدشده"
			}), notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: n.body
			}, n.id))] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					onSaveNote();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "note",
						className: "text-sm text-muted",
						children: "یادداشت خودتان روی این روز"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "note",
						value: noteBody,
						onChange: (e) => onNoteBody(e.target.value),
						rows: 2,
						className: "rounded-md border border-line bg-canvas px-3 py-2 text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "self-start rounded-sm border border-line px-3 py-2 text-sm",
						children: "ثبت یادداشت"
					})
				]
			})
		]
	});
}
function TradeForm({ pageId, onAdd }) {
	const [symbol, setSymbol] = (0, import_react.useState)("");
	const [side, setSide] = (0, import_react.useState)("long");
	const [pnl, setPnl] = (0, import_react.useState)("");
	const [stop, setStop] = (0, import_react.useState)("unset");
	const [reason, setReason] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-2 px-3 pb-4",
		onSubmit: (e) => {
			e.preventDefault();
			if (!symbol.trim()) return;
			const n = Number(pnl);
			onAdd({
				id: `t-${Date.now()}`,
				pageId,
				symbol: symbol.trim(),
				side,
				pnl: pnl.trim() && Number.isFinite(n) ? n : null,
				respectedStop: stop === "unset" ? null : stop === "yes",
				recordedReason: reason.trim() || null,
				psychologyTags: []
			});
			setSymbol("");
			setPnl("");
			setReason("");
			setStop("unset");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "معاملهٔ تکی این برگه‌ها را ندارد. اگر خودتان اضافه کنید، عامل همان را می‌بیند."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: symbol,
				onChange: (e) => setSymbol(e.target.value),
				placeholder: "نماد",
				className: "rounded-sm border border-line bg-canvas px-3 py-2 text-sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: side,
					onChange: (e) => setSide(e.target.value),
					className: "rounded-sm border border-line bg-canvas px-2 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "long",
						children: "لانگ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "short",
						children: "شورت"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: pnl,
					onChange: (e) => setPnl(e.target.value),
					placeholder: "نتیجه",
					inputMode: "decimal",
					className: "w-full rounded-sm border border-line bg-canvas px-3 py-2 text-sm tabular-nums"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				value: stop,
				onChange: (e) => setStop(e.target.value),
				className: "rounded-sm border border-line bg-canvas px-2 py-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "unset",
						children: "حد ضرر ثبت نشده"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "yes",
						children: "حد ضرر رعایت شد"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "no",
						children: "حد ضرر رعایت نشد"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: reason,
				onChange: (e) => setReason(e.target.value),
				placeholder: "دلیل ثبت‌شده، اگر هست",
				className: "rounded-sm border border-line bg-canvas px-3 py-2 text-sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "rounded-sm border border-line py-2 text-sm",
				children: "افزودن معامله"
			})
		]
	});
}
var SplitComponent = Desk;
//#endregion
export { SplitComponent as component };
