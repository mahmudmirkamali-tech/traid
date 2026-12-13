import type { Cell, CommentLine, Page } from "./types";

const v = (raw: string, uncertain?: string): Cell =>
  uncertain ? { raw, kind: "value", uncertain } : { raw, kind: "value" };

const l = (raw: string): Cell => ({ raw, kind: "label" });

const blank = (): Cell => ({ raw: "", kind: "blank" });

const line = (
  id: string,
  lineNo: number,
  ink: CommentLine["ink"],
  role: CommentLine["role"],
  confidence: CommentLine["confidence"],
  text: string | null,
  unreadable = false,
): CommentLine => ({
  id,
  line: lineNo,
  ink,
  role,
  confidence,
  text,
  unreadable,
});

export const pages: Page[] = [
  {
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
        rows: [
          [l("PNL"), l("winrate"), l("Net Profit"), l("P.Factor"), l("out Blnc"), l("in Blnc")],
          [v("+21.8"), v("69.57"), v("43.92"), v("4,51"), v("257"), v("211")],
        ],
      },
      {
        id: "d12-dd",
        title: "دراودان",
        layout: "cells",
        rows: [
          [
            v("0%"),
            l("D.B.DD"),
            v("1,94%"),
            l("Mx.B.D.D"),
            v("100.869 $", "نقطهٔ این عدد ممکن است جداکنندهٔ هزارگان باشد؛ خام نقل می‌شود."),
            l("Valum.T"),
          ],
        ],
      },
      {
        id: "d12-side",
        title: "لانگ و شورت",
        layout: "header-values",
        rows: [
          [l("Net Profit"), l("P.Factor"), l("Los 6"), l("win 21"), v("27"), l("total.Tr")],
          [v("13.12"), v("2.44"), v("3"), v("9"), v("12"), l("Long")],
          [v("30.8"), v("10.03"), v("3"), v("12"), v("15"), l("Short")],
        ],
      },
      {
        id: "d12-pips",
        title: "پیپ و میانگین",
        layout: "header-values",
        rows: [
          [l("LLT"), l("LwT"), l("Total PiPs"), l("AV PiPs"), l("AV Trade")],
          [v("-6"), v("11,92"), v("4423"), v("163,8"), v("1,62")],
        ],
      },
      {
        id: "d12-pf2",
        title: "ضریب دوم",
        layout: "cells",
        rows: [[l("P.Factor"), v("1,95")]],
      },
    ],
    comments: [
      line("d12-12", 12, "red", "question", "low", null),
      line("d12-12b", 12, "black", "note", "low", null),
      line("d12-13", 13, "black", "note", "low", null),
      line(
        "d12-14",
        14,
        "black",
        "note",
        "medium",
        "که چارت فقط طلا معامله کردم. اول روزم معامله باز نکردم.",
      ),
      line("d12-15", 15, "black", "note", "high", "استراحت کامل روز قبل خیلی کمک کرد."),
      line("d12-16q", 16, "red", "question", "medium", "توی چه بازه‌ای اصرار داشتی؟"),
      line(
        "d12-16",
        16,
        "black",
        "note",
        "medium",
        "توی کنترل احساسات مشکل داشتم. حالم عصبی بهم ریخت.",
      ),
      line("d12-17", 17, "black", "note", "low", null),
      line("d12-19", 19, "red", "question", "low", null),
      line("d12-20", 20, "black", "note", "low", null),
      line("d12-22m", 22, "red", "marker", "high", "نتیجه"),
      line("d12-22", 22, "black", "note", "low", null),
      line("d12-24", 24, "black", "note", "low", null),
      line("d12-26", 26, "black", "note", "low", null),
    ],
  },
  {
    id: "day-13",
    year: 23,
    month: 9,
    day: 13,
    pageNo: 3,
    dateLabel: "سال ۲۳، ماه ۹، روز ۱۳",
    image: "/journal/day-13.jpg",
    tables: [
      {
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
            l("in BL"),
          ],
          [
            v("-5.8"),
            l("LLT"),
            v("016", "خامِ نوشته ۰۱۶ است؛ تبدیل به ۰٫۱۶ یا ۱۶ قطعی نیست."),
            l("P.Factor"),
            v("233"),
            l("out BL"),
          ],
          [
            v("-69.2", "خوانش رقم این خانه مطمئن نیست."),
            l("Av.RR"),
            v("-0.42"),
            l("Av Trade"),
            v("24"),
            l("Net Profit"),
          ],
        ],
      },
      {
        id: "d13-side",
        title: "لانگ و شورت",
        layout: "header-values",
        rows: [
          [l("N.P"), l("P.F"), l("Los 29"), l("win 32"), v("61"), l("Total Trade")],
          [
            v("-13"),
            v("0/6", "روی کاغذ شبیه ۰/۶ است؛ به‌عنوان ضریبِ قطعی حساب نمی‌شود."),
            v("10"),
            v("10"),
            v("20"),
            l("Long"),
          ],
          [v("-12"), blank(), v("19"), v("22"), v("41"), l("Short")],
        ],
      },
    ],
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
      line("d13-26", 26, "blue", "note", "low", null),
    ],
  },
];
