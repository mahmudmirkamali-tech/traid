import { createServerFn } from "@tanstack/react-start";

type InMessage = {
  role: "user" | "assistant" | "tool";
  content?: string | null;
  tool_call_id?: string;
  tool_calls?: {
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }[];
};

export type AgentStepResult =
  | {
      ok: true;
      kind: "tool_calls";
      toolCalls: { id: string; name: string; arguments: string }[];
      assistant: InMessage;
    }
  | { ok: true; kind: "text"; content: string }
  | { ok: false; error: string; unavailable: boolean };

const SYSTEM = `تو عامل ژورنال معاملاتی «نما» هستی. فقط از ابزارها واقعیت می‌گیری.
ساختار پرونده: برگهٔ روزانه است، نه هفته. اگر کاربر هفته گفت و ابزار هفته‌ای نشان نداد، بگو نامشخص است و روزها را جابه‌جا نکن.
عدد، دلیل و حال روانی را اختراع نکن. اگر خطی text ندارد یا خط‌خورده است، بگو نامشخص.
برچسب‌ها:
- recorded: عدد یا جملهٔ با confidence بالا که ابزار داده
- reading: confidence متوسط؛ بگو ممکن است بد خوانده شده باشد
- analysis: جمع یا مقایسهٔ تو، نه حرف نویسنده
- unknown: هر چیزی که در ابزار نیست، از جمله علت ضرر اگر واژهٔ چون/دلیل/باعث در متن نباشد
سؤال‌های قرمز رویداد نیستند.
قبل از هر تغییر فقط propose_change را صدا بزن و متوقف شو.
در پایان حتماً submit_answer را صدا بزن. sources را از idهای ابزار کپی کن.
اگر کاربر رفتار، بازار، سشن، الگو یا انضباط خواست، behavior را صدا بزن. قیمت، سشن و اندیکاتور را نساز. اگر مدل بینایی نداری، عکس را ندیده فرض کن و متن نخوانده را حدس نزن.`;

const TOOLS = [
  fn("list_pages", "فهرست برگه‌های واقعی ژورنال", {}),
  fn("get_page", "خانه‌ها و یادداشت‌های یک روز", { day: { type: "number" } }, ["day"]),
  fn("net_figures", "خانه‌های سود و زیان با برچسب PNL یا Net Profit یا N.P", {
    day: { type: "number" },
  }),
  fn("consistency", "جمع ردیف‌ها در برابر سرستون و وین‌ریت", { day: { type: "number" } }, ["day"]),
  fn(
    "behavior",
    "رفتار معامله‌گر از جدول و یادداشت: جهت، وین‌ریت، روان، حد ضرر. قیمت بازار ندارد.",
    { day: { type: "number" } },
  ),
  fn("find_label", "جست‌وجوی برچسب جدول", {
    day: { type: "number" },
    label: { type: "string" },
  }, ["label"]),
  fn("search_trades", "معامله‌های تکی و وضعیت حد ضرر", {
    day: { type: "number" },
    respectedStop: { type: "string", enum: ["true", "false", "missing"] },
  }),
  fn("update_memory", "یک جمله برای حافظهٔ همین گفتگو", { note: { type: "string" } }, ["note"]),
  fn(
    "propose_change",
    "پیشنهاد ثبت یا حذف یادداشت. خودش اعمال نمی‌کند.",
    {
      op: { type: "string", enum: ["add_note", "delete_note"] },
      summary: { type: "string" },
      pageId: { type: "string" },
      body: { type: "string" },
      noteId: { type: "string" },
    },
    ["op", "summary"],
  ),
  fn(
    "submit_answer",
    "پاسخ نهایی مستند",
    {
      title: { type: "string" },
      claims: {
        type: "array",
        items: {
          type: "object",
          properties: {
            tag: { type: "string", enum: ["recorded", "reading", "analysis", "unknown"] },
            text: { type: "string" },
            sources: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  type: { type: "string" },
                  id: { type: "string" },
                  label: { type: "string" },
                  pageId: { type: "string" },
                },
              },
            },
          },
          required: ["tag", "text"],
        },
      },
    },
    ["title", "claims"],
  ),
];

function fn(
  name: string,
  description: string,
  properties: Record<string, unknown>,
  required: string[] = [],
) {
  return {
    type: "function" as const,
    function: {
      name,
      description,
      parameters: { type: "object", properties, required, additionalProperties: false },
    },
  };
}

function unavailable(status: number, body: string) {
  return (
    status === 401 ||
    status === 402 ||
    status === 403 ||
    /spending-limit|out of credits|insufficient/i.test(body)
  );
}

export const agentStep = createServerFn({ method: "POST" })
  .validator((input: { messages?: InMessage[]; round?: number }) => {
    const messages = Array.isArray(input?.messages) ? input.messages.slice(-16) : [];
    return { messages, round: input?.round ?? 0 };
  })
  .handler(async ({ data }): Promise<AgentStepResult> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false, error: "مدل زبانی در این محیط نیست.", unavailable: true };
    }
    const messages = [
      { role: "system", content: SYSTEM },
      ...data.messages.map((m) => {
        if (m.role === "tool") {
          return { role: "tool", tool_call_id: m.tool_call_id, content: m.content ?? "" };
        }
        if (m.tool_calls) {
          return { role: "assistant", content: m.content ?? null, tool_calls: m.tool_calls };
        }
        return { role: m.role, content: m.content ?? "" };
      }),
    ];
    let res: Response;
    try {
      res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(45000),
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.1,
          max_tokens: 900,
          messages,
          tools: TOOLS,
          tool_choice: data.round === 0 ? "required" : "auto",
        }),
      });
    } catch {
      return { ok: false, error: "ارتباط با مدل برقرار نشد.", unavailable: true };
    }
    if (!res.ok) {
      const body = await res.text();
      return {
        ok: false,
        error: unavailable(res.status, body)
          ? "مدل زبانی الان در دسترس نیست."
          : "مدل پاسخ نداد.",
        unavailable: unavailable(res.status, body) || res.status >= 500,
      };
    }
    const body = (await res.json()) as {
      choices?: {
        message?: {
          content?: string | null;
          tool_calls?: {
            id: string;
            type: "function";
            function: { name: string; arguments: string };
          }[];
        };
      }[];
    };
    const message = body.choices?.[0]?.message;
    const calls = message?.tool_calls ?? [];
    if (calls.length) {
      return {
        ok: true,
        kind: "tool_calls",
        toolCalls: calls.map((c) => ({
          id: c.id,
          name: c.function.name,
          arguments: c.function.arguments,
        })),
        assistant: {
          role: "assistant",
          content: message?.content ?? null,
          tool_calls: calls,
        },
      };
    }
    return { ok: true, kind: "text", content: message?.content?.trim() || "" };
  });
