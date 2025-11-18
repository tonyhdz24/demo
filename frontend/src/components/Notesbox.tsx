import { useState } from 'react';

interface NotesBoxProps {
  notes: Array<{
    id: string;
    text: string;
    author: string;
    created_at: string;
  }>;
  onAddNote: (text: string) => Promise<void>;
  onDeleteNote: (id: string) => Promise<void>;
}

export default function NotesBox({ notes, onAddNote, onDeleteNote }: NotesBoxProps) {
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleAdd = async () => {
    if (!value.trim()) return;

    setIsSaving(true);
    await onAddNote(value.trim());
    setValue("");
    setIsSaving(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-2">Internal Notes</h2>
      <p className="text-gray-500 text-sm mb-4">Only visible to shop employees</p>

      {/* Note List */}
      <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
        {notes.length === 0 ? (
          <p className="text-gray-500 text-sm italic">No notes yet</p>
        ) : (
          notes.map((n) => (
            <div key={n.id} className="p-3 rounded bg-gray-50 border relative">

              {/* DELETE BUTTON */}
              <button
                onClick={() => onDeleteNote(n.id)}
                className="absolute top-2 right-2 text-red-500 text-xs hover:underline"
              >
                delete
              </button>

              <p className="text-sm text-gray-800 whitespace-pre-line">{n.text}</p>
              <div className="text-xs text-gray-500 mt-1">
                {n.author || "Unknown"} — {new Date(n.created_at).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Entry Box */}
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a new note…"
        rows={3}
        className="w-full border border-gray-300 rounded-lg p-2 resize-none focus:ring-2 focus:ring-yellow-500"
      />

      <button
        className="mt-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:bg-gray-400"
        onClick={handleAdd}
        disabled={isSaving || !value.trim()}
      >
        {isSaving ? "Saving…" : "Add Note"}
      </button>
    </div>
  );
}
