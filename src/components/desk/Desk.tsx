import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  Cell as BarCell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { pages } from "@/lib/journal/seed";
import { useJournal } from "@/lib/journal/store";
import { askJournal } from "@/lib/agent/run";
import { behaviorClaims, sideBars } from "@/lib/journal/behavior";
import type { Claim, ClaimTag, JournalDB, Page, SourceRef, Trade } from "@/lib/journal/types";

const PROMPTS = [
  "روز ۱۳ را بررسی کن و بگو ضرر کجا ثبت شده و دلیلش چیست.",
  "اگر دلیل در یادداشت روشن نیست، عکس و خط‌های خوانده‌نشده را جدا کن.",
  "حال روز ۱۲ را با روز ۱۳ فقط بر اساس متن خوانده‌شده مقایسه کن.",
  "گزارش عملکرد همین برگه‌ها را بساز.",
  "معامله‌هایی که حد ضرر را رعایت نکرده‌اند پیدا کن.",
  "وین‌ریت روز ۱۲ را با تعداد برد و باخت همان برگه مقایسه کن.",
  "هفته ششم را بررسی کن و بگو چرا ضرر کردیم.",
  "رفتار این دو روز را بگو. قیمت بازار را حدس نزن.",
];

const TAG: Record<ClaimTag, string> = {
  recorded: "ثبت‌شده",
  reading: "خوانش دست‌خط",
  analysis: "تحلیل",
  unknown: "نامشخص",
};

export function Desk() {
  const journal = useJournal();
  const [pane, setPane] = useState<"sheet" | "agent">("sheet");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [voiceHint, setVoiceHint] = useState("");
  const [listening, setListening] = useState(false);
  const [noteBody, setNoteBody] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    void useJournal.persist.rehydrate();
  }, []);

  const page = pages.find((p) => p.id === journal.focusPageId) ?? pages[0];
  const db: JournalDB = { pages, trades: journal.trades, notes: journal.notes };
  const bars = sideBars(pages);
  const behavior = behaviorClaims(db);

  useEffect(() => {
    if (!journal.focusLineId) return;
    document.getElementById(`line-${journal.focusLineId}`)?.scrollIntoView({ block: "center" });
  }, [journal.focusLineId, page.id]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setDraft("");
    setBusy(true);
    setPane("agent");
    journal.push({ id: `u-${Date.now()}`, role: "user", text: q });
    const prior = journal.thread
      .filter((t) => t.role === "user" || t.answer)
      .slice(-8)
      .reduce<{ user: string; title: string }[]>((acc, turn, i, arr) => {
        if (turn.role === "user") {
          const next = arr[i + 1];
          acc.push({ user: turn.text, title: next?.answer?.title ?? "" });
        }
        return acc;
      }, []);
    try {
      const answer = await askJournal(q, db, journal.memory, prior);
      journal.remember(answer.memoryNote);
      journal.push({ id: `a-${Date.now()}`, role: "agent", text: answer.title, answer });
    } finally {
      setBusy(false);
    }
  }

  function openSource(source: SourceRef) {
    if (source.pageId) journal.setFocus(source.pageId, source.lineId ?? null);
    if (source.type === "cell") {
      const id = `cell-${source.id.replaceAll(":", "-")}`;
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
    }
    setPane("sheet");
  }

  function confirmPending() {
    const last = [...journal.thread].reverse().find((t) => t.answer?.pending);
    const change = last?.answer?.pending;
    if (!change) return;
    if (change.op === "add_note" && change.body) {
      journal.addNote({
        id: `note-${Date.now()}`,
        pageId: change.pageId ?? page.id,
        tradeId: null,
        body: change.body,
        createdAt: new Date().toISOString(),
      });
    }
    if (change.op === "delete_note" && change.noteId) journal.deleteNote(change.noteId);
    journal.clearPending();
    journal.push({
      id: `a-${Date.now()}`,
      role: "agent",
      text: "تغییر اعمال شد",
      answer: {
        title: "تغییر اعمال شد",
        steps: [{ tool: "apply_change", detail: change.summary }],
        claims: [{ tag: "recorded", text: change.summary, sources: [] }],
        pending: null,
        mode: "journal",
        memoryNote: null,
        notice: null,
      },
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
        claims: [{ tag: "unknown", text: "درخواست تغییر رد شد. ژورنال دست نخورده است.", sources: [] }],
        pending: null,
        mode: "journal",
        memoryNote: null,
        notice: null,
      },
    });
  }

  function toggleVoice() {
    const w = window as Window & {
      SpeechRecognition?: new () => SpeechRec;
      webkitSpeechRecognition?: new () => SpeechRec;
    };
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
      setDraft((d) => (d ? `${d} ${said}` : said));
    };
    rec.onerror = () => setVoiceHint("ضبط صدا انجام نشد.");
    rec.onend = () => setListening(false);
    setListening(true);
    setVoiceHint("");
    rec.start();
  }

  function speak(text: string) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fa-IR";
    window.speechSynthesis.speak(u);
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-canvas text-ink">
      <header className="shrink-0 border-b border-line px-4 py-3 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-muted">ژورنال دست‌نویس</p>
            <h1 className="text-2xl font-semibold tracking-tight">نما</h1>
          </div>
          <p className="max-w-md text-sm text-muted">
            دو برگ واقعی: روز ۱۲ و ۱۳، ماه ۹، سال ۲۳. عامل فقط همین خانه‌ها و خط‌های خوانده‌شده را نقل می‌کند.
          </p>
        </div>
      </header>

      <div
        className={`flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[17rem_minmax(0,1fr)_22rem] ${
          pane === "sheet" ? "overflow-y-auto lg:overflow-hidden" : "overflow-hidden"
        }`}
      >
        <aside
          className={`${pane === "sheet" ? "block" : "hidden"} min-h-0 border-line lg:block lg:overflow-y-auto lg:border-l`}
        >
          <div className="flex flex-col gap-2 p-3">
            {pages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => journal.setFocus(item.id, null)}
                className={`rounded-md px-3 py-3 text-right transition-colors duration-150 ${
                  item.id === page.id ? "bg-paper text-ink-strong" : "bg-surface text-ink hover:bg-raised"
                }`}
              >
                <span className="block text-sm font-medium">{item.dateLabel}</span>
                <span className={`mt-1 block text-xs ${item.id === page.id ? "text-ink-strong/70" : "text-muted"}`}>
                  برگه {item.pageNo}
                </span>
              </button>
            ))}
          </div>
          <TradeForm
            pageId={page.id}
            onAdd={(trade) => journal.addTrade(trade)}
          />
          <div className="px-3 pb-4">
            <button
              type="button"
              className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
              onClick={() => {
                if (!confirmReset) {
                  setConfirmReset(true);
                  return;
                }
                journal.resetJournal();
                setConfirmReset(false);
              }}
            >
              {confirmReset ? "تأیید پاک‌کردن یادداشت‌های افزوده‌شده" : "پاک‌کردن افزوده‌ها"}
            </button>
          </div>
        </aside>

        <main className={`${pane === "sheet" ? "block" : "hidden"} min-h-0 min-w-0 lg:block lg:overflow-y-auto`}>
          <PageView
            page={page}
            notes={journal.notes.filter((n) => n.pageId === page.id)}
            focusLineId={journal.focusLineId}
            noteBody={noteBody}
            onNoteBody={setNoteBody}
            onSaveNote={() => {
              const body = noteBody.trim();
              if (!body) return;
              journal.addNote({
                id: `note-${Date.now()}`,
                pageId: page.id,
                tradeId: null,
                body,
                createdAt: new Date().toISOString(),
              });
              setNoteBody("");
            }}
            bars={bars}
            behavior={behavior}
            onSource={openSource}
          />
        </main>

        <section
          className={`${pane === "agent" ? "flex" : "hidden"} min-h-0 flex-1 flex-col border-line lg:flex lg:border-r`}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <h2 className="text-base font-medium">عامل</h2>
            {journal.memory.length > 0 && (
              <p className="max-w-[12rem] truncate text-xs text-faint">{journal.memory.at(-1)}</p>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4">
            {journal.thread.length === 0 && (
              <p className="text-sm text-muted">
                دستور چندمرحله‌ای بدهید. ردپای جست‌وجو زیر هر پاسخ می‌آید. اگر دلیل روی برگه نباشد، نامشخص می‌ماند.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={busy}
                  onClick={() => void send(prompt)}
                  className="rounded-sm border border-line bg-surface px-3 py-2 text-right text-xs text-muted transition-colors duration-150 hover:text-ink disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
            {journal.thread.map((turn) => (
              <article key={turn.id} className="rounded-lg bg-surface p-3">
                {turn.role === "user" ? (
                  <p className="text-sm">{turn.text}</p>
                ) : (
                  <AgentBody turnText={turn.text} answer={turn.answer} onSource={openSource} onSpeak={speak} />
                )}
              </article>
            ))}
            {busy && <p className="text-sm text-muted">در حال گشتن برگه‌ها…</p>}
            {journal.thread.some((t) => t.answer?.pending) && (
              <div className="rounded-lg border border-line bg-raised p-3">
                <p className="text-sm font-medium">این تغییر هنوز اعمال نشده</p>
                <p className="mt-1 text-sm text-muted">
                  {[...journal.thread].reverse().find((t) => t.answer?.pending)?.answer?.pending?.summary}
                </p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={confirmPending} className="rounded-sm bg-paper px-3 py-2 text-sm text-ink-strong">
                    تأیید
                  </button>
                  <button type="button" onClick={rejectPending} className="rounded-sm border border-line px-3 py-2 text-sm">
                    رد
                  </button>
                </div>
              </div>
            )}
          </div>
          <form
            className="shrink-0 border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send(draft);
            }}
          >
            <label className="sr-only" htmlFor="ask">
              دستور
            </label>
            <textarea
              id="ask"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(draft);
                }
              }}
              rows={3}
              placeholder="مثلاً: روز ۱۳ را ببین و بگو دلیل ضرر نوشته شده یا نه"
              className="w-full resize-none rounded-md border border-line bg-canvas px-3 py-2 text-sm outline-none focus:border-paper"
            />
            {voiceHint && <p className="mt-2 text-xs text-muted">{voiceHint}</p>}
            <div className="mt-2 flex gap-2">
              <button type="submit" disabled={busy} className="rounded-sm bg-paper px-4 py-2 text-sm font-medium text-ink-strong disabled:opacity-50">
                بفرست
              </button>
              <button type="button" onClick={toggleVoice} className="rounded-sm border border-line px-4 py-2 text-sm">
                {listening ? "در حال شنیدن" : "صدا"}
              </button>
            </div>
          </form>
        </section>
      </div>

      <nav className="flex shrink-0 border-t border-line bg-canvas lg:hidden">
        <button type="button" className="flex-1 py-3 text-sm" onClick={() => setPane("sheet")}>
          برگه
        </button>
        <button type="button" className="flex-1 py-3 text-sm" onClick={() => setPane("agent")}>
          عامل
        </button>
      </nav>
    </div>
  );
}

function AgentBody({
  turnText,
  answer,
  onSource,
  onSpeak,
}: {
  turnText: string;
  answer?: import("@/lib/journal/types").AgentAnswer;
  onSource: (s: SourceRef) => void;
  onSpeak: (text: string) => void;
}) {
  if (!answer) return <p className="text-sm">{turnText}</p>;
  const spoken = answer.claims.map((c) => c.text).join(" ");
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium">{answer.title}</h3>
        <button type="button" className="shrink-0 text-xs text-muted" onClick={() => onSpeak(spoken)}>
          بخوان
        </button>
      </div>
      {answer.notice && <p className="text-xs text-muted">{answer.notice}</p>}
      {answer.steps.length > 0 && (
        <ol className="flex flex-col gap-1 border-r border-line pr-3 text-xs text-faint">
          {answer.steps.map((step, i) => (
            <li key={`${step.tool}-${i}`}>
              <span className="text-muted">{step.tool}</span>
              <span className="mt-0.5 block break-words">{step.detail}</span>
            </li>
          ))}
        </ol>
      )}
      {answer.claims.map((claim, i) => (
        <div key={`${claim.tag}-${i}`} className="flex flex-col gap-2">
          <p className="text-sm">
            <span
              className={`ml-2 inline-block rounded-sm px-1.5 py-0.5 text-xs ${
                claim.tag === "unknown"
                  ? "text-loss"
                  : claim.tag === "recorded"
                    ? "bg-paper text-ink-strong"
                    : "text-muted"
              }`}
            >
              {TAG[claim.tag]}
            </span>
            {claim.text}
          </p>
          {claim.sources.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {claim.sources.map((source) => (
                <button
                  key={`${source.type}-${source.id}-${source.label}`}
                  type="button"
                  onClick={() => onSource(source)}
                  className="rounded-sm border border-line px-2 py-1 text-xs text-muted"
                >
                  {source.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PageView({
  page,
  notes,
  focusLineId,
  noteBody,
  onNoteBody,
  onSaveNote,
  bars,
  behavior,
  onSource,
}: {
  page: Page;
  notes: { id: string; body: string }[];
  focusLineId: string | null;
  noteBody: string;
  onNoteBody: (v: string) => void;
  onSaveNote: () => void;
  bars: { name: string; v: number }[];
  behavior: Claim[];
  onSource: (s: SourceRef) => void;
}) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <h2 className="text-xl font-medium">{page.dateLabel}</h2>
        <p className="text-sm text-muted">عکس اصلی منبع است. جدول زیر رونوشت خانه‌هاست، نه تفسیر.</p>
      </div>
      <img
        src={page.image}
        alt={page.dateLabel}
        className="w-full rounded-lg border border-line bg-paper"
      />
      <div className="h-44 rounded-lg bg-surface p-3">
        <p className="mb-2 text-xs text-muted">N.P لانگ و شورت، همان عددهای جدول</p>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={bars}>
            <XAxis dataKey="name" tick={{ fill: "var(--color-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "var(--color-faint)", fontSize: 12 }} axisLine={false} tickLine={false} width={36} />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                background: "var(--color-raised)",
                border: "1px solid var(--color-line)",
                borderRadius: 8,
                color: "var(--color-ink)",
              }}
            />
            <Bar dataKey="v" radius={[4, 4, 0, 0]}>
              {bars.map((row) => (
                <BarCell key={row.name} fill={row.v < 0 ? "var(--color-loss)" : "var(--color-gain)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <section className="flex flex-col gap-3 rounded-lg bg-surface p-3">
        <div>
          <h3 className="text-sm font-medium">رفتار، از روی همین برگه‌ها</h3>
          <p className="text-xs text-muted">جهت، وین‌ریت، یادداشت و حد ضرر. قیمت بازار و سشن ساخته نمی‌شود.</p>
        </div>
        {behavior.map((claim, i) => (
          <div key={`${claim.tag}-${i}`} className="flex flex-col gap-2">
            <p className="text-sm">
              <span
                className={`ml-2 inline-block rounded-sm px-1.5 py-0.5 text-xs ${
                  claim.tag === "unknown"
                    ? "text-loss"
                    : claim.tag === "recorded"
                      ? "bg-paper text-ink-strong"
                      : "text-muted"
                }`}
              >
                {TAG[claim.tag]}
              </span>
              {claim.text}
            </p>
            {claim.sources.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {claim.sources.map((source) => (
                  <button
                    key={`${source.type}-${source.id}-${source.label}`}
                    type="button"
                    onClick={() => onSource(source)}
                    className="rounded-sm border border-line px-2 py-1 text-xs text-muted"
                  >
                    {source.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>
      {page.tables.map((table) => (
        <div key={table.id} className="overflow-x-auto rounded-lg bg-surface">
          <p className="px-3 pt-3 text-sm font-medium">{table.title}</p>
          <table className="w-full border-collapse text-sm">
            <tbody>
              {table.rows.map((row, r) => (
                <tr key={r} className="border-t border-line">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      id={`cell-${page.id}-${table.id}-${r}-${c}`}
                      className={`px-3 py-2 align-top tabular-nums ${cell.kind === "label" ? "text-muted" : "text-ink"}`}
                    >
                      {cell.raw || "—"}
                      {cell.uncertain ? <span className="mr-1 text-xs text-loss"> نامطمئن</span> : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">یادداشت روی برگه</h3>
        {page.comments.map((line) => (
          <div
            key={line.id}
            id={`line-${line.id}`}
            className={`rounded-md px-3 py-2 text-sm ${focusLineId === line.id ? "bg-raised" : "bg-surface"}`}
          >
            <span className="text-xs text-faint">
              خط {line.line}
              {line.role === "question" ? " · سؤال" : ""}
              {line.unreadable ? " · خط‌خورده" : ""}
              {line.confidence === "low" && !line.text ? " · خوانده نشد" : ""}
              {line.confidence === "medium" ? " · خوانش متوسط" : ""}
              {line.confidence === "high" && line.text ? " · خوانش مطمئن" : ""}
            </span>
            <p className="mt-1">{line.text ?? (line.unreadable ? "زیر خط‌خوردگی متنی ثبت نشده." : "متن این خط در پروندهٔ قابل‌نقل نیست.")}</p>
          </div>
        ))}
      </div>
      {notes.length > 0 && (
        <div>
          <h3 className="text-sm font-medium">یادداشت‌های تأییدشده</h3>
          {notes.map((n) => (
            <p key={n.id} className="mt-2 text-sm text-muted">
              {n.body}
            </p>
          ))}
        </div>
      )}
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSaveNote();
        }}
      >
        <label htmlFor="note" className="text-sm text-muted">
          یادداشت خودتان روی این روز
        </label>
        <textarea
          id="note"
          value={noteBody}
          onChange={(e) => onNoteBody(e.target.value)}
          rows={2}
          className="rounded-md border border-line bg-canvas px-3 py-2 text-sm outline-none"
        />
        <button type="submit" className="self-start rounded-sm border border-line px-3 py-2 text-sm">
          ثبت یادداشت
        </button>
      </form>
    </div>
  );
}

function TradeForm({ pageId, onAdd }: { pageId: string; onAdd: (trade: Trade) => void }) {
  const [symbol, setSymbol] = useState("");
  const [side, setSide] = useState<"long" | "short">("long");
  const [pnl, setPnl] = useState("");
  const [stop, setStop] = useState<"unset" | "yes" | "no">("unset");
  const [reason, setReason] = useState("");

  return (
    <form
      className="flex flex-col gap-2 px-3 pb-4"
      onSubmit={(e) => {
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
          psychologyTags: [],
        });
        setSymbol("");
        setPnl("");
        setReason("");
        setStop("unset");
      }}
    >
      <p className="text-sm text-muted">معاملهٔ تکی این برگه‌ها را ندارد. اگر خودتان اضافه کنید، عامل همان را می‌بیند.</p>
      <input
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="نماد"
        className="rounded-sm border border-line bg-canvas px-3 py-2 text-sm"
      />
      <div className="flex gap-2">
        <select
          value={side}
          onChange={(e) => setSide(e.target.value as "long" | "short")}
          className="rounded-sm border border-line bg-canvas px-2 py-2 text-sm"
        >
          <option value="long">لانگ</option>
          <option value="short">شورت</option>
        </select>
        <input
          value={pnl}
          onChange={(e) => setPnl(e.target.value)}
          placeholder="نتیجه"
          inputMode="decimal"
          className="w-full rounded-sm border border-line bg-canvas px-3 py-2 text-sm tabular-nums"
        />
      </div>
      <select
        value={stop}
        onChange={(e) => setStop(e.target.value as "unset" | "yes" | "no")}
        className="rounded-sm border border-line bg-canvas px-2 py-2 text-sm"
      >
        <option value="unset">حد ضرر ثبت نشده</option>
        <option value="yes">حد ضرر رعایت شد</option>
        <option value="no">حد ضرر رعایت نشد</option>
      </select>
      <input
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="دلیل ثبت‌شده، اگر هست"
        className="rounded-sm border border-line bg-canvas px-3 py-2 text-sm"
      />
      <button type="submit" className="rounded-sm border border-line py-2 text-sm">
        افزودن معامله
      </button>
    </form>
  );
}

type SpeechRec = {
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};
