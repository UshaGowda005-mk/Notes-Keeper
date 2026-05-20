import { Link } from "react-router-dom";

function Dashboard() {
  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "280px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  const buttonStyle = {
    padding: "10px 15px",
    marginTop: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    color: "white",
    width: "100%",
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        📒 Notes Keeper Dashboard
      </h1>

      <p style={{ textAlign: "center" }}>
        Manage your notes using MERN Stack
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        {/* User Authentication */}
        <div style={cardStyle}>
          <h2>🔐 User Authentication</h2>

          <p>
            Login and authenticate users securely.
          </p>

          <Link to="/login">
            <button
              style={{
                ...buttonStyle,
                backgroundColor: "blue",
              }}
            >
              Open Login Page
            </button>
          </Link>
        </div>

        {/* Add Notes */}
        <div style={cardStyle}>
          <h2>📝 Add Notes</h2>

          <p>
            Create and store your personal notes.
          </p>

          <Link to="/notes">
            <button
              style={{
                ...buttonStyle,
                backgroundColor: "green",
              }}
            >
              Add Notes
            </button>
          </Link>
        </div>

        {/* Search Notes */}
        <div style={cardStyle}>
          <h2>🔍 Search Notes</h2>

          <p>
            Search notes instantly by title.
          </p>

          <Link to="/notes">
            <button
              style={{
                ...buttonStyle,
                backgroundColor: "orange",
              }}
            >
              Search Notes
            </button>
          </Link>
        </div>

        {/* MongoDB Storage */}
        <div style={cardStyle}>
          <h2>💾 MongoDB Storage</h2>

          <p>
            View notes saved in MongoDB database.
          </p>

          <a
            href="mongodb://localhost:27017"
            target="_blank"
            rel="noreferrer"
          >
            <button
              style={{
                ...buttonStyle,
                backgroundColor: "purple",
              }}
            >
              Open MongoDB
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;