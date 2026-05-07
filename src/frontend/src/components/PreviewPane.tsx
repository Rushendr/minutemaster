// ============================================================
// PREVIEW PANE (Right Side)
// Shows a live A4 letterhead preview of the meeting minutes.
// This is exactly what will print/export as PDF.
// ============================================================

import { useMeetingStore } from "../hooks/useMeetingStore";

export function PreviewPane() {
  const {
    title,
    date,
    time,
    organizer,
    attendees,
    agenda,
    discussionHtml,
    actionItems,
    decisions,
  } = useMeetingStore();

  // Format date nicely: "May 7, 2026"
  const formattedDate = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not set";

  return (
    // Scrollable right column — slate background so the white A4 stands out
    <div
      className="flex-1 lg:w-1/2 overflow-y-auto bg-slate-100 print:bg-white print:overflow-visible"
      data-ocid="preview_pane"
    >
      <div className="p-6 flex justify-center print:p-0">
        {/* A4 document — white card with shadow */}
        <div
          id="print-area"
          className="bg-white shadow-2xl w-full max-w-[794px] min-h-[1123px] p-12 print:shadow-none print:p-10"
          data-ocid="preview.document"
        >
          {/* ——— DOCUMENT HEADER ——— */}
          <div className="border-b-4 border-indigo-600 pb-6 mb-8">
            {/* Small label */}
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">
              Meeting Minutes
            </p>

            {/* Main title */}
            <h1 className="text-3xl font-black text-slate-900 mb-3 leading-tight">
              {title || "Untitled Meeting"}
            </h1>

            {/* Metadata row */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-500">
              <span>
                <strong className="text-slate-700">Date:</strong>{" "}
                {formattedDate}
              </span>
              {time && (
                <span>
                  <strong className="text-slate-700">Time:</strong> {time}
                </span>
              )}
              {organizer && (
                <span>
                  <strong className="text-slate-700">Organizer:</strong>{" "}
                  {organizer}
                </span>
              )}
            </div>
            {attendees.length > 0 && (
              <p className="text-sm text-slate-500 mt-1">
                <strong className="text-slate-700">Attendees:</strong>{" "}
                {attendees.join(", ")}
              </p>
            )}
          </div>

          {/* ——— AGENDA ——— */}
          {agenda.some((a) => a.trim()) && (
            <div className="mb-8">
              <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">
                Agenda
              </h3>
              <ol className="list-decimal list-inside space-y-1.5">
                {agenda
                  .filter((a) => a.trim())
                  .map((item, idx) => (
                    <li
                      // biome-ignore lint/suspicious/noArrayIndexKey: static agenda items, idx is stable
                      key={`preview-agenda-${idx}`}
                      className="text-slate-700 text-sm"
                    >
                      {item}
                    </li>
                  ))}
              </ol>
            </div>
          )}

          {/* ——— DISCUSSION NOTES ——— */}
          {discussionHtml && discussionHtml !== "<p></p>" && (
            <div className="mb-8">
              <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">
                Minutes &amp; Discussion
              </h3>
              {/* Render Tiptap HTML safely */}
              <div
                className="text-slate-700 leading-relaxed prose prose-sm max-w-none"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: Tiptap editor output is sanitized
                dangerouslySetInnerHTML={{ __html: discussionHtml }}
              />
            </div>
          )}

          {/* ——— ACTION ITEMS ——— */}
          {actionItems.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">
                Action Items
              </h3>
              <div className="space-y-3">
                {actionItems.map((item, idx) => (
                  <div
                    key={item.id}
                    // Blue/indigo left border makes action items visually distinct
                    className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border-l-4 border-indigo-400"
                    data-ocid={`preview.action_item.${idx + 1}`}
                  >
                    {/* Checkbox placeholder */}
                    <div className="mt-0.5 flex-shrink-0">
                      <div className="w-4 h-4 border-2 border-indigo-400 rounded" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800">
                        {item.task || "(No task description)"}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5">
                        {item.owner && (
                          <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tight">
                            Owner: {item.owner}
                          </span>
                        )}
                        {item.dueDate && (
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                            Due: {item.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ——— DECISIONS ——— */}
          {decisions.some((d) => d.text.trim()) && (
            <div className="mb-8">
              <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">
                Decisions
              </h3>
              <div className="space-y-2">
                {decisions
                  .filter((d) => d.text.trim())
                  .map((d, idx) => (
                    <div
                      key={d.id}
                      className="flex items-start gap-3"
                      data-ocid={`preview.decision.${idx + 1}`}
                    >
                      <span className="text-indigo-500 mt-0.5">✓</span>
                      <p className="text-sm text-slate-700">{d.text}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ——— EMPTY STATE ——— */}
          {!title && !discussionHtml && actionItems.length === 0 && (
            <div className="text-center py-16" data-ocid="preview.empty_state">
              <p className="text-slate-400 text-sm">
                Start filling in the form on the left to see your meeting
                minutes appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
