// ============================================================
// DECISIONS LIST
// Records final decisions made during the meeting.
// Press Alt+D (keyboard shortcut) or click "Add Decision".
// ============================================================

import { Plus, Trash2 } from "lucide-react";
import { useMeetingStore } from "../hooks/useMeetingStore";

export function DecisionsList() {
  const { decisions, addDecision, updateDecision, removeDecision } =
    useMeetingStore();

  return (
    <div data-ocid="decisions">
      {/* Section header with Add button */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Decisions
        </p>
        <button
          type="button"
          onClick={addDecision}
          className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
          data-ocid="decisions.add_button"
        >
          <Plus className="w-3.5 h-3.5" /> Add Decision
        </button>
      </div>

      {/* Decision rows */}
      <div className="space-y-2">
        {decisions.map((decision, idx) => (
          <div
            key={decision.id}
            className="flex items-center gap-2"
            data-ocid={`decisions.item.${idx + 1}`}
          >
            <input
              type="text"
              placeholder="Record the final decision made..."
              value={decision.text}
              onChange={(e) => updateDecision(decision.id, e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              data-ocid={`decisions.input.${idx + 1}`}
            />
            <button
              type="button"
              onClick={() => removeDecision(decision.id)}
              className="text-slate-300 hover:text-red-500 transition-colors flex-shrink-0"
              aria-label="Remove decision"
              data-ocid={`decisions.delete_button.${idx + 1}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {decisions.length === 0 && (
        <p
          className="text-sm text-slate-400 italic py-2"
          data-ocid="decisions.empty_state"
        >
          No decisions recorded. Click "Add Decision" or press Alt+D.
        </p>
      )}
    </div>
  );
}
