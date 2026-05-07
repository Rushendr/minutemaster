// ============================================================
// TEMPLATE SELECTOR
// Click a template to pre-fill the entire meeting form.
// Edit the templates array below to change or add presets.
// ============================================================

import { clearSavedMeeting } from "../hooks/useAutoSave";
import { type MeetingState, useMeetingStore } from "../hooks/useMeetingStore";

// --- Template definitions ---
// Edit title, time, organizer, and agenda topics here.
const templates: { label: string; data: Partial<MeetingState> }[] = [
  {
    label: "Daily Standup",
    data: {
      title: "Daily Standup",
      time: "9:00 AM",
      organizer: "Team Lead",
      agenda: ["Yesterday's updates", "Today's plan", "Blockers"],
      actionItems: [],
      decisions: [],
      discussionHtml: "",
      attendees: [],
    },
  },
  {
    label: "Project Sync",
    data: {
      title: "Project Sync",
      time: "2:00 PM",
      organizer: "Project Manager",
      agenda: ["Status update", "Timeline review", "Open issues", "Next steps"],
      actionItems: [],
      decisions: [],
      discussionHtml: "",
      attendees: [],
    },
  },
  {
    label: "Board Meeting",
    data: {
      title: "Board Meeting",
      time: "10:00 AM",
      organizer: "Chairman",
      agenda: [
        "Opening remarks",
        "Financial report",
        "Strategic initiatives",
        "Any other business",
      ],
      actionItems: [],
      decisions: [],
      discussionHtml: "",
      attendees: [],
    },
  },
];

export function TemplateSelector() {
  const loadMeeting = useMeetingStore((s) => s.loadMeeting);
  const today = new Date().toISOString().slice(0, 10);

  function applyTemplate(tpl: Partial<MeetingState>) {
    // Clear saved state so fresh template is used on next load
    clearSavedMeeting();
    loadMeeting({ ...tpl, date: today } as MeetingState);
  }

  return (
    <div className="mb-6" data-ocid="template_selector">
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
        Quick Templates
      </p>
      <div className="flex flex-wrap gap-2">
        {templates.map((tpl) => (
          <button
            key={tpl.label}
            type="button"
            onClick={() => applyTemplate(tpl.data)}
            className="px-4 py-1.5 text-xs font-bold border border-border rounded-full hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-colors"
            data-ocid={`template.${tpl.label.toLowerCase().replace(/\s+/g, "-")}.button`}
          >
            {tpl.label}
          </button>
        ))}
      </div>
    </div>
  );
}
