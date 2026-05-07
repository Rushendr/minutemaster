// ============================================================
// EXPORT UTILITIES
// Functions for Markdown generation, share links, and printing.
// ============================================================

import type { MeetingState } from "../hooks/useMeetingStore";

// --- Strip HTML tags from Tiptap output for plain-text export ---
function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

// --- Generate Markdown string from meeting data ---
export function generateMarkdown(meeting: MeetingState): string {
  const lines: string[] = [];

  lines.push(`# ${meeting.title || "Meeting Minutes"}`);
  lines.push("");
  lines.push(
    `**Date:** ${meeting.date || "—"} | **Time:** ${meeting.time || "—"}`,
  );
  lines.push(`**Organizer:** ${meeting.organizer || "—"}`);
  lines.push(`**Attendees:** ${meeting.attendees.join(", ") || "—"}`);
  lines.push("");

  if (meeting.agenda.some((a) => a.trim())) {
    lines.push("## Agenda");
    for (const item of meeting.agenda.filter((a) => a.trim())) {
      lines.push(`- ${item}`);
    }
    lines.push("");
  }

  if (meeting.discussionHtml) {
    lines.push("## Discussion");
    lines.push(stripHtml(meeting.discussionHtml));
    lines.push("");
  }

  if (meeting.actionItems.length > 0) {
    lines.push("## Action Items");
    for (const item of meeting.actionItems) {
      const due = item.dueDate ? ` — Due: ${item.dueDate}` : "";
      const owner = item.owner ? ` (${item.owner})` : "";
      lines.push(`- [ ] ${item.task}${owner}${due}`);
    }
    lines.push("");
  }

  if (meeting.decisions.length > 0) {
    lines.push("## Decisions");
    for (const d of meeting.decisions.filter((d) => d.text.trim())) {
      lines.push(`- ${d.text}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

// --- Generate a shareable URL with Base64-encoded meeting data ---
export function generateShareLink(meeting: MeetingState): string {
  const json = JSON.stringify(meeting);
  const encoded = btoa(unescape(encodeURIComponent(json)));
  const url = new URL(window.location.href);
  url.search = "";
  url.searchParams.set("data", encoded);
  return url.toString();
}

// --- Parse share link from current URL ?data= param ---
export function parseShareLink(): MeetingState | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get("data");
    if (!encoded) return null;
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json) as MeetingState;
  } catch {
    return null;
  }
}

// --- Trigger browser print dialog (renders only the preview pane via CSS) ---
export function triggerPrint() {
  window.print();
}
