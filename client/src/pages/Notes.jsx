import { useEffect, useState } from "react";
import axios from "axios";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const userEmail = localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");

    window.location.href = "/login";
  };
   const fetchNotes = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/notes/${userEmail}`
    );

    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await axios.post(
      "http://localhost:5000/api/notes",
      {
        title,
        content,
        userEmail,
      }
    );
    setTitle("");
    setContent("");

    fetchNotes();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7ff",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ color: "#333" }}>
            My Notes
          </h1>

          <p style={{ color: "gray" }}>
            {userEmail}
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ff4d4d",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Enter Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
        />

        <textarea
          placeholder="Enter Note Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px",
          }}
          />
        <button
          onClick={addNote}
          style={{
            marginTop: "20px",
            backgroundColor: "#667eea",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Add Note
        </button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {notes.map((note) => (
          <div
            key={note._id}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#333" }}>
              {note.title}
            </h3>
            <p style={{ color: "#666" }}>
              {note.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;