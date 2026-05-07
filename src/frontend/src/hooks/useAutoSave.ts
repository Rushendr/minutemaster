// ============================================================
// AUTO-SAVE HOOK
// Saves meeting state to localStorage every 2 seconds (debounced).
// Also loads from localStorage on first render.
// ============================================================

import { useEffect, useRef } from "react";
import { type MeetingState, useMeetingStore } from "./useMeetingStore";

const STORAGE_KEY = "minutemaster-meeting";

// --- Save to localStorage ---
export function saveMeeting(data: MeetingState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota exceeded or unavailable — silent fail
  }
}

// --- Load from localStorage ---
export function loadSavedMeeting(): MeetingState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MeetingState;
  } catch {
    return null;
  }
}

// --- Clear saved meeting ---
export function clearSavedMeeting() {
  localStorage.removeItem(STORAGE_KEY);
}

// --- React hook: auto-save with debounce ---
export function useAutoSave() {
  const meeting = useMeetingStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Build the serializable state slice
    const state: MeetingState = {
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      organizer: meeting.organizer,
      attendees: meeting.attendees,
      agenda: meeting.agenda,
      discussionHtml: meeting.discussionHtml,
      actionItems: meeting.actionItems,
      decisions: meeting.decisions,
    };

    // Debounce: wait 2 seconds after last change before saving
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => saveMeeting(state), 2000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [
    meeting.title,
    meeting.date,
    meeting.time,
    meeting.organizer,
    meeting.attendees,
    meeting.agenda,
    meeting.discussionHtml,
    meeting.actionItems,
    meeting.decisions,
  ]);
}
