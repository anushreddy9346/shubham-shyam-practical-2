import { useState } from "react";

export default function TextDisplay() {
  const [text, setText] = useState("");

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f9fafb",
      fontFamily: "sans-serif",
      margin: 0,
      padding: 0
    }}>
      <div style={{
        background: "white",
        padding: "2.5rem",
        borderRadius: "16px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        width: "90%",
        maxWidth: "480px",
        textAlign: "center"
      }}>

        <h2 style={{ color: "#111", marginBottom: "0.3rem", fontSize: "1.6rem" }}>
          ⌨️ Type Something
        </h2>
        <p style={{ color: "#aaa", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
          Watch your text appear live below
        </p>

        <input
          type="text"
          placeholder="Start typing here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={100}
          style={{
            width: "100%",
            padding: "0.8rem 1rem",
            fontSize: "1rem",
            border: "2px solid #e5e7eb",
            borderRadius: "10px",
            outline: "none",
            boxSizing: "border-box",
            background: "white",
            color: "#111"
          }}
        />

        <p style={{ textAlign: "right", fontSize: "0.75rem", color: "#bbb", margin: "0.4rem 0 1.2rem" }}>
          {text.length} / 100
        </p>

        <div style={{
          background: "#f3f4f6",
          borderRadius: "10px",
          padding: "1rem 1.2rem",
          minHeight: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          {text ? (
            <p style={{ margin: 0, color: "#111", fontSize: "1rem" }}>
              💬 <strong>{text}</strong>
            </p>
          ) : (
            <p style={{ margin: 0, color: "#ccc", fontSize: "0.9rem" }}>
              Your text will appear here...
            </p>
          )}
        </div>

        {text && (
          <button
            onClick={() => setText("")}
            style={{
              marginTop: "1rem",
              width: "100%",
              padding: "0.7rem",
              background: "#fee2e2",
              color: "#ef4444",
              border: "none",
              borderRadius: "10px",
              fontSize: "0.9rem",
              cursor: "pointer",
              fontWeight: "bold"
            }}>
            ✕ Clear
          </button>
        )}

      </div>
    </div>
  );
}