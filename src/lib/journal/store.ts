import { create } from "zustand";
import { persist } from "zustand/middleware";
import { pages } from "./seed";
import type { AgentAnswer, Note, Trade } from "./types";

export type Turn = {
  id: string;
  role: "user" | "agent";
  text: string;
  answer?: AgentAnswer;
};

type JournalState = {
  trades: Trade[];
  notes: Note[];
  memory: string[];
  thread: Turn[];
  focusPageId: string;
  focusLineId: string | null;
  hydrated: boolean;
  setFocus: (pageId: string, lineId?: string | null) => void;
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  addTrade: (trade: Trade) => void;
  push: (turn: Turn) => void;
  clearPending: () => void;
  remember: (note: string | null) => void;
  resetJournal: () => void;
  setHydrated: (value: boolean) => void;
};

export const useJournal = create<JournalState>()(
  persist(
    (set) => ({
      trades: [],
      notes: [],
      memory: [],
      thread: [],
      focusPageId: pages[0]?.id ?? "day-12",
      focusLineId: null,
      hydrated: false,
      setFocus: (focusPageId, focusLineId = null) => set({ focusPageId, focusLineId }),
      addNote: (note) => set((s) => ({ notes: [...s.notes, note] })),
      deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      addTrade: (trade) => set((s) => ({ trades: [...s.trades, trade] })),
      push: (turn) => set((s) => ({ thread: [...s.thread, turn].slice(-40) })),
      clearPending: () =>
        set((s) => ({
          thread: s.thread.map((turn) =>
            turn.answer?.pending
              ? { ...turn, answer: { ...turn.answer, pending: null } }
              : turn,
          ),
        })),
      remember: (note) => (note ? set((s) => ({ memory: [...s.memory, note].slice(-8) })) : undefined),
      resetJournal: () =>
        set({
          trades: [],
          notes: [],
          memory: [],
          thread: [],
          focusPageId: pages[0]?.id ?? "day-12",
          focusLineId: null,
        }),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "nema-journal-v1",
      skipHydration: true,
      partialize: (s) => ({
        trades: s.trades,
        notes: s.notes,
        memory: s.memory,
        thread: s.thread,
        focusPageId: s.focusPageId,
      }),
    },
  ),
);
