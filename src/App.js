 import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  const inputRef = useRef(null);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes =
      JSON.parse(localStorage.getItem("notes")) || [];

    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add note
  const addNote = () => {
    if (input.trim() === "") return;

    setNotes([
      ...notes,
      {
        text: input,
        isEditing: false,
      },
    ]);

    setInput("");

    // Focus input field
    inputRef.current.focus();
  };

  // Delete note
  const deleteNote = (indexToDelete) => {
    const updatedNotes = notes.filter(
      (_, index) => index !== indexToDelete
    );

    setNotes(updatedNotes);
  };

  // Toggle edit mode
  const toggleEdit = (index) => {
    const updatedNotes = [...notes];

    updatedNotes[index].isEditing =
      !updatedNotes[index].isEditing;

    setNotes(updatedNotes);
  };

  // Edit note text
  const editNote = (index, newText) => {
    const updatedNotes = [...notes];

    updatedNotes[index].text = newText;

    setNotes(updatedNotes);
  };

  return (
    <div className="app">
      <h1>📝 Notes App</h1>

      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter your note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addNote}>Add</button>
      </div>

      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            {note.isEditing ? (
              <input
                type="text"
                value={note.text}
                onChange={(e) =>
                  editNote(index, e.target.value)
                }
              />
            ) : (
              <span>{note.text}</span>
            )}

            <div className="buttons">
              <button onClick={() => toggleEdit(index)}>
                {note.isEditing ? "Save" : "Edit"}
              </button>

              <button onClick={() => deleteNote(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      {notes.length === 0 && (
  <p className="empty-message">
    No notes yet. Add one!
  </p>
)}
    </div>
  );
}

export default App;