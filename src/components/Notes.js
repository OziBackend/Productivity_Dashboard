import React, { useRef } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const Notes = () => {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const noteRef = useRef();

  const addNote = () => {
    const text = noteRef.current.value.trim();
    if (text) {
      setNotes([...notes, { id: Date.now(), text }]);
      noteRef.current.value = "";
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="card">
      <h2>📝 Notes</h2>
      <textarea ref={noteRef} placeholder="Write a note..."></textarea>
      <button onClick={addNote}>Add Note</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}
            <button
              style={{ marginLeft: "10px", background: "red" }}
              onClick={() => deleteNote(note.id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
