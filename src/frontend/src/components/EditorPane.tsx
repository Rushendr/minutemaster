// ============================================================
// EDITOR PANE (Left Side)
// Contains all input controls for the meeting.
// Each section is clearly labeled — edit one section at a time.
// ============================================================

import { Plus, Trash2 } from "lucide-react";
import { useMeetingStore } from "../hooks/useMeetingStore";
import { ActionItemsList } from "./ActionItemsList";
import { AttendeePicker } from "./AttendeePicker";
import { DecisionsList } from "./DecisionsList";
import { RichTextEditor } from "./RichTextEditor";
import { TemplateSelector } from "./TemplateSelector";

export function EditorPane() {
  const {
    title,
    date,
    time,
    organizer,
    agenda,
    addAgendaItem,
    updateAgendaItem,
    removeAgendaItem,
    setField,
  } = useMeetingStore();

  return (
    // Scrollable left column
    <div
      className="flex-1 lg:w-1/2 overflow-y-auto bg-card border-r border-border"
      data-ocid="editor_pane"
    >
      <div className="p-6 space-y-8 max-w-2xl">
        {/* ——— TEMPLATES ——— */}
        <TemplateSelector />

        {/* ——— METADATA ——— */}
        <section data-ocid="metadata_section">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
            Meeting Details
          </p>

          {/* Meeting title — big input */}
          <input
            type="text"
            placeholder="Meeting Title"
            value={title}
            onChange={(e) => setField("title", e.target.value)}
            className="text-2xl font-bold w-full bg-transparent outline-none border-b-2 border-transparent focus:border-indigo-200 pb-2 mb-4 placeholder:text-slate-300"
            data-ocid="meeting.title.input"
          />

          <div className="grid grid-cols-2 gap-3 mb-3">
            {/* Date */}
            <div>
              <label
                className="text-[10px] font-bold text-slate-400 uppercase block mb-1"
                htmlFor="meeting-date"
              >
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setField("date", e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                data-ocid="meeting.date.input"
                id="meeting-date"
              />
            </div>

            {/* Time */}
            <div>
              <label
                className="text-[10px] font-bold text-slate-400 uppercase block mb-1"
                htmlFor="meeting-time"
              >
                Time
              </label>
              <input
                type="text"
                placeholder="e.g. 10:00 AM"
                value={time}
                onChange={(e) => setField("time", e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                data-ocid="meeting.time.input"
                id="meeting-time"
              />
            </div>
          </div>

          {/* Organizer */}
          <div className="mb-3">
            <label
              className="text-[10px] font-bold text-slate-400 uppercase block mb-1"
              htmlFor="meeting-organizer"
            >
              Organizer
            </label>
            <input
              type="text"
              placeholder="Name of meeting organizer"
              value={organizer}
              onChange={(e) => setField("organizer", e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              data-ocid="meeting.organizer.input"
              id="meeting-organizer"
            />
          </div>

          {/* Attendees — autocomplete picker */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Attendees
            </p>
            <AttendeePicker />
          </div>
        </section>

        {/* ——— AGENDA ——— */}
        <section data-ocid="agenda_section">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Agenda
            </p>
            <button
              type="button"
              onClick={addAgendaItem}
              className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              data-ocid="agenda.add_button"
            >
              <Plus className="w-3.5 h-3.5" /> Add Topic
            </button>
          </div>

          <div className="space-y-2">
            {agenda.map((item, idx) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: agenda items reorder rarely, idx is stable here
                key={`agenda-${idx}`}
                className="flex items-center gap-2"
                data-ocid={`agenda.item.${idx + 1}`}
              >
                <span className="text-slate-400 text-sm w-5 flex-shrink-0">
                  {idx + 1}.
                </span>
                <input
                  type="text"
                  placeholder="Agenda topic..."
                  value={item}
                  onChange={(e) => updateAgendaItem(idx, e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                  data-ocid={`agenda.input.${idx + 1}`}
                />
                {agenda.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeAgendaItem(idx)}
                    className="text-slate-300 hover:text-red-500 transition-colors"
                    aria-label="Remove agenda item"
                    data-ocid={`agenda.delete_button.${idx + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ——— DISCUSSION (Rich Text) ——— */}
        <section data-ocid="discussion_section">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
            Discussion Notes
          </p>
          <RichTextEditor />
        </section>

        {/* ——— ACTION ITEMS ——— */}
        <section data-ocid="action_items_section">
          <ActionItemsList />
        </section>

        {/* ——— DECISIONS ——— */}
        <section data-ocid="decisions_section">
          <DecisionsList />
        </section>
      </div>
    </div>
  );
}
