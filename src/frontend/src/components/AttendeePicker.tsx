// ============================================================
// ATTENDEE PICKER
// Type to search team members from the list in data/teamMembers.ts
// Click a suggestion to add. Click the × on a chip to remove.
// ============================================================

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { teamMembers } from "../data/teamMembers";
import { useMeetingStore } from "../hooks/useMeetingStore";

export function AttendeePicker() {
  const { attendees, addAttendee, removeAttendee } = useMeetingStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter suggestions: match query, exclude already added
  const suggestions = teamMembers.filter(
    (name) =>
      name.toLowerCase().includes(query.toLowerCase()) &&
      !attendees.includes(name),
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectSuggestion(name: string) {
    addAttendee(name);
    setQuery("");
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setOpen(false);
    // Press Enter to add typed name directly if it's not in the list
    if (e.key === "Enter" && query.trim()) {
      addAttendee(query.trim());
      setQuery("");
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative" data-ocid="attendee_picker">
      {/* Current attendees as removable chips */}
      {attendees.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {attendees.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full border border-indigo-200"
              data-ocid="attendee.chip"
            >
              {name}
              <button
                type="button"
                onClick={() => removeAttendee(name)}
                className="text-indigo-400 hover:text-indigo-700 ml-0.5"
                aria-label={`Remove ${name}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Text input */}
      <input
        type="text"
        placeholder="Type a name to add attendee..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300"
        data-ocid="attendee.search_input"
      />

      {/* Autocomplete dropdown */}
      {open && suggestions.length > 0 && (
        <ul className="absolute z-20 w-full mt-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden max-h-48 overflow-y-auto">
          {suggestions.map((name) => (
            <li
              key={name}
              className="px-3 py-2 text-sm cursor-pointer hover:bg-indigo-50 hover:text-indigo-700"
              onMouseDown={() => selectSuggestion(name)} // mousedown fires before blur
              data-ocid="attendee.suggestion"
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
