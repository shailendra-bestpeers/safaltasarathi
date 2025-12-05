import { useEffect, useState } from "react";
import { notesData } from "../sectionsData";

export default function Notes({ id }) {
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(`notes_${id}`) || "";
    } catch (e) {
      return "";
    }
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      localStorage.setItem(`notes_${id}`, text);
    }, 500);
    return () => clearTimeout(handler);
  }, [text, id]);

  return (
    <div className="notes-block">
      <label
        htmlFor={`notes-${id}`}
        className="notes-label block font-medium mb-2"
      >
        {notesData.label}
      </label>

      <textarea
        id={`notes-${id}`}
        rows={3}
        className="w-full p-2 border rounded"
        placeholder={notesData.placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p className="note-print-view text-sm text-gray-600 mt-2">
        {text ? text : notesData.emptyText}
      </p>
    </div>
  );
}
