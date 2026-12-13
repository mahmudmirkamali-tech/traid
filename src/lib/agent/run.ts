import { runLocalAgent } from "./local";
import { agentStep } from "./step";
import { runTool, type ToolCall } from "./tools";
import type { AgentAnswer, Claim, ClaimTag, JournalDB, SourceRef } from "../journal/types";

type LoopMessage = {
  role: "user" | "assistant" | "tool";
  content?: string | null;
  tool_call_id?: string;
  tool_calls?: {
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }[];
};

let modelDown = false;

const NOTICE =
  "مدل زبانی الان در دسترس نیست. این پاسخ از جست‌وجوی خود برگه‌ها ساخته شده و عددی به آن اضافه نشده.";

export async function askJournal(
  text: string,
  db: JournalDB,
  memory: string[],
  prior: { user: string; title: string }[],
): Promise<AgentAnswer> {
  if (!modelDown) {
    try {
      const modeled = await modelLoop(text, db, memory, prior);
      if (modeled) return modeled;
    } catch {
      modelDown = true;
    }
  }
  const local = runLocalAgent(text, db, memory);
  return modelDown ? { ...local, notice: NOTICE } : local;
}

async function modelLoop(
  text: string,
  db: JournalDB,
  memory: string[],
  prior: { user: string; title: string }[],
): Promise<AgentAnswer | null> {
  const messages: LoopMessage[] = [];
  if (memory.length) {
    messages.push({ role: "user", content: `حافظهٔ گفتگو، نه واقعیت تازه: ${memory.slice(-6).join(" | ")}` });
  }
  for (const turn of prior.slice(-4)) {
    messages.push({ role: "user", content: turn.user });
    messages.push({ role: "assistant", content: turn.title });
  }
  messages.push({ role: "user", content: text });

  const steps: AgentAnswer["steps"] = [];
  const evidence: string[] = [];

  for (let round = 0; round < 5; round += 1) {
    const step = await agentStep({ data: { messages, round } });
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
        claims: [
          {
            tag: "analysis",
            text: step.content || "مدل متنی نداد.",
            sources: [],
          },
        ],
        pending: null,
        mode: "model",
        memoryNote: null,
        notice: null,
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
          notice: null,
        };
      }
      const ran = runTool(call.name, call.arguments, db);
      const packed = JSON.stringify(ran.output).slice(0, 6000);
      evidence.push(packed);
      steps.push({ tool: call.name, detail: preview(packed) });
      if (ran.pending) {
        messages.push({ role: "tool", tool_call_id: call.id, content: packed });
        return {
          title: "قبل از تغییر، تأیید لازم است",
          steps,
          claims: [
            {
              tag: "unknown",
              text: "مدل تغییر را پیشنهاد کرد ولی اعمال نشد.",
              sources: [],
            },
          ],
          pending: ran.pending,
          mode: "model",
          memoryNote: ran.memory,
          notice: null,
        };
      }
      messages.push({ role: "tool", tool_call_id: call.id, content: packed });
    }
  }

  return {
    title: "جست‌وجو ناتمام ماند",
    steps,
    claims: [
      {
        tag: "unknown",
        text: "مدل تا سقف مراحل به پاسخ نهایی نرسید. یافته‌های ابزار در ردپا هست؛ علت اضافه‌ای ساخته نشده.",
        sources: [],
      },
    ],
    pending: null,
    mode: "model",
    memoryNote: null,
    notice: null,
  };
}

function parseAnswer(raw: string): { title: string; claims: Claim[] } {
  try {
    const data = JSON.parse(raw) as { title?: string; claims?: Claim[] };
    const claims = Array.isArray(data.claims)
      ? data.claims
          .filter((c) => c && typeof c.text === "string")
          .map((c) => ({
            tag: (["recorded", "reading", "analysis", "unknown"].includes(c.tag)
              ? c.tag
              : "analysis") as ClaimTag,
            text: c.text,
            sources: Array.isArray(c.sources) ? c.sources.map(cleanSource) : [],
          }))
      : [];
    return { title: data.title || "جمع‌بندی", claims };
  } catch {
    return {
      title: "جمع‌بندی",
      claims: [{ tag: "analysis", text: raw.slice(0, 800), sources: [] }],
    };
  }
}

function cleanSource(s: SourceRef): SourceRef {
  return {
    type: s?.type || "page",
    id: String(s?.id ?? ""),
    label: String(s?.label ?? "منبع"),
    pageId: s?.pageId,
    lineId: s?.lineId,
  };
}

function ground(claims: Claim[], evidence: string): Claim[] {
  const extra: Claim[] = [];
  for (const claim of claims) {
    if (claim.tag === "unknown") continue;
    const nums = claim.text.match(/\d+(?:[.,]\d+)?/g) ?? [];
    for (const num of nums) {
      const plain = num.replace(",", ".");
      if (!evidence.includes(num) && !evidence.includes(plain)) {
        extra.push({
          tag: "unknown",
          text: `عدد ${num} در خروجی ابزارهای این نوبت نبود. آن را واقعیت ثبت‌شده حساب نکنید.`,
          sources: [],
        });
      }
    }
  }
  return [...claims, ...extra];
}

function preview(packed: string): string {
  return packed.length > 180 ? `${packed.slice(0, 180)}…` : packed;
}

export type { ToolCall };
