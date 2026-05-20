function NoteCard({ note }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
    </div>
  );
}

export default NoteCard;