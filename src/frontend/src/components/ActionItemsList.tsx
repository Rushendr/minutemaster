// ============================================================
// ACTION ITEMS LIST
// Each row has Task, Owner, and Due Date fields.
// Press Alt+N (keyboard shortcut) or click "Add Action Item".
// ============================================================

import { Plus, Trash2 } from "lucide-react";
import { useMeetingStore } from "../hooks/useMeetingStore";

export function ActionItemsList() {
  const { actionItems, addActionItem, updateActionItem, removeActionItem } =
    useMeetingStore();

  return (
    <div data-ocid="action_items">
      {/* Section header with Add button */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Action Items
        </p>
        <button
          type="button"
          onClick={addActionItem}
          className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
          data-ocid="action_items.add_button"
        >
          <Plus className="w-3.5 h-3.5" /> Add Item
        </button>
      </div>

      {/* Column headers */}
      {actionItems.length > 0 && (
        <div className="grid grid-cols-[1fr_auto_auto_auto] gap-2 mb-1 px-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">
            Task
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase w-24">
            Owner
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase w-28">
            Due Date
          </span>
          <span className="w-6" />
        </div>
      )}

      {/* Action item rows */}
      <div className="space-y-2">
        {actionItems.map((item, idx) => (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_auto_auto_auto] gap-2 items-center"
            data-ocid={`action_items.item.${idx + 1}`}
          >
            <input
              type="text"
              placeholder="Describe the task..."
              value={item.task}
              onChange={(e) =>
                updateActionItem(item.id, "task", e.target.value)
              }
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              data-ocid={`action_items.task.${idx + 1}`}
            />
            <input
              type="text"
              placeholder="Owner"
              value={item.owner}
              onChange={(e) =>
                updateActionItem(item.id, "owner", e.target.value)
              }
              className="w-24 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              data-ocid={`action_items.owner.${idx + 1}`}
            />
            <input
              type="date"
              value={item.dueDate}
              onChange={(e) =>
                updateActionItem(item.id, "dueDate", e.target.value)
              }
              className="w-28 bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
              data-ocid={`action_items.due_date.${idx + 1}`}
            />
            <button
              type="button"
              onClick={() => removeActionItem(item.id)}
              className="text-slate-300 hover:text-red-500 transition-colors"
              aria-label="Remove action item"
              data-ocid={`action_items.delete_button.${idx + 1}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {actionItems.length === 0 && (
        <p
          className="text-sm text-slate-400 italic py-2"
          data-ocid="action_items.empty_state"
        >
          No action items yet. Click "Add Item" or press Alt+N.
        </p>
      )}
    </div>
  );
}
