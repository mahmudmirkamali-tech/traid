export type Confidence = "high" | "medium" | "low";

export type Cell = {
  raw: string;
  kind: "label" | "value" | "blank";
  /** When set, the glyph is not reliable enough to treat as a fact. */
  uncertain?: string;
};

export type SheetTable = {
  id: string;
  title: string;
  /** First row is column titles; later rows are records. */
  layout: "header-values" | "inline-pairs" | "cells";
  rows: Cell[][];
};

export type CommentLine = {
  id: string;
  line: number;
  ink: "red" | "black" | "blue";
  role: "question" | "note" | "marker";
  confidence: Confidence;
  /** Null when this ink was not reliably transcribed. */
  text: string | null;
  /** True when the writer crossed the words out. */
  unreadable: boolean;
};

export type Page = {
  id: string;
  year: number;
  month: number;
  day: number;
  pageNo: number;
  dateLabel: string;
  image: string;
  tables: SheetTable[];
  comments: CommentLine[];
};

export type Trade = {
  id: string;
  pageId: string | null;
  symbol: string;
  side: "long" | "short";
  pnl: number | null;
  respectedStop: boolean | null;
  recordedReason: string | null;
  psychologyTags: string[];
};

export type Note = {
  id: string;
  pageId: string | null;
  tradeId: string | null;
  body: string;
  createdAt: string;
};

export type JournalDB = {
  pages: Page[];
  trades: Trade[];
  notes: Note[];
};

export type SourceRef = {
  type: "page" | "cell" | "line" | "trade" | "note" | "image";
  id: string;
  label: string;
  pageId?: string;
  lineId?: string;
};

export type ClaimTag = "recorded" | "reading" | "analysis" | "unknown";

export type Claim = {
  tag: ClaimTag;
  text: string;
  sources: SourceRef[];
};

export type AgentStepTrace = {
  tool: string;
  detail: string;
};

export type PendingChange = {
  id: string;
  op: "add_note" | "delete_note";
  summary: string;
  pageId?: string;
  body?: string;
  noteId?: string;
};

export type AgentAnswer = {
  title: string;
  steps: AgentStepTrace[];
  claims: Claim[];
  pending: PendingChange | null;
  mode: "journal" | "model";
  memoryNote: string | null;
  notice: string | null;
};
