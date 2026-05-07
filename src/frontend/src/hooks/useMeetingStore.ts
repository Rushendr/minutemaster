// ============================================================
// MEETING STORE (Zustand)
// This is the central state for the entire meeting.
// All components read/write meeting data through this store.
// ============================================================

import { create } from "zustand";

// --- Types ---

export interface ActionItem {
  id: string;
  task: string;
  owner: string;
  dueDate: string;
}

export interface Decision {
  id: string;
  text: string;
}

export interface MeetingState {
  title: string;
  date: string;
  time: string;
  organizer: string;
  attendees: string[];
  agenda: string[];
  discussionHtml: string;
  actionItems: ActionItem[];
  decisions: Decision[];
}

// --- Store interface with actions ---

interface MeetingStore extends MeetingState {
  // Update any top-level field
  setField: <K extends keyof MeetingState>(
    key: K,
    value: MeetingState[K],
  ) => void;

  // Attendees
  addAttendee: (name: string) => void;
  removeAttendee: (name: string) => void;

  // Agenda
  addAgendaItem: () => void;
  updateAgendaItem: (index: number, value: string) => void;
  removeAgendaItem: (index: number) => void;

  // Action Items
  addActionItem: () => void;
  updateActionItem: (
    id: string,
    field: keyof ActionItem,
    value: string,
  ) => void;
  removeActionItem: (id: string) => void;

  // Decisions
  addDecision: () => void;
  updateDecision: (id: string, value: string) => void;
  removeDecision: (id: string) => void;

  // Load full state (e.g., from localStorage or share link)
  loadMeeting: (data: MeetingState) => void;
}

// --- Default empty meeting ---

const emptyMeeting = (): MeetingState => ({
  title: "",
  date: new Date().toISOString().slice(0, 10),
  time: "",
  organizer: "",
  attendees: [],
  agenda: [""],
  discussionHtml: "",
  actionItems: [],
  decisions: [],
});

// --- Zustand store ---

export const useMeetingStore = create<MeetingStore>((set) => ({
  ...emptyMeeting(),

  setField: (key, value) => set(() => ({ [key]: value })),

  addAttendee: (name) =>
    set((s) => ({
      attendees: s.attendees.includes(name)
        ? s.attendees
        : [...s.attendees, name],
    })),

  removeAttendee: (name) =>
    set((s) => ({ attendees: s.attendees.filter((a) => a !== name) })),

  addAgendaItem: () => set((s) => ({ agenda: [...s.agenda, ""] })),

  updateAgendaItem: (index, value) =>
    set((s) => {
      const updated = [...s.agenda];
      updated[index] = value;
      return { agenda: updated };
    }),

  removeAgendaItem: (index) =>
    set((s) => ({ agenda: s.agenda.filter((_, i) => i !== index) })),

  addActionItem: () =>
    set((s) => ({
      actionItems: [
        ...s.actionItems,
        { id: crypto.randomUUID(), task: "", owner: "", dueDate: "" },
      ],
    })),

  updateActionItem: (id, field, value) =>
    set((s) => ({
      actionItems: s.actionItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    })),

  removeActionItem: (id) =>
    set((s) => ({ actionItems: s.actionItems.filter((a) => a.id !== id) })),

  addDecision: () =>
    set((s) => ({
      decisions: [...s.decisions, { id: crypto.randomUUID(), text: "" }],
    })),

  updateDecision: (id, value) =>
    set((s) => ({
      decisions: s.decisions.map((d) =>
        d.id === id ? { ...d, text: value } : d,
      ),
    })),

  removeDecision: (id) =>
    set((s) => ({ decisions: s.decisions.filter((d) => d.id !== id) })),

  loadMeeting: (data) => set(() => ({ ...data })),
}));
