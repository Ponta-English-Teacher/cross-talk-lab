"use client";

export default function SubtopicSelector({ subtopics = [], language = "en", onSelect, onBack }) {
  const isJA = language === "ja";

  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "16px 20px" }}>
      <button
        onClick={onBack}
        style={{
          marginBottom: 20,
          padding: "6px 12px",
          background: "#f5f5f5",
          borderRadius: 6,
          border: "1px solid #ccc",
          cursor: "pointer",
        }}
      >
        ← {isJA ? "テーマに戻る" : "Back to Themes"}
      </button>

      <h2 style={{ fontSize: 22, margin: "8px 0" }}>
        {isJA ? "サブトピックを選んでください" : "Choose a Subtopic"}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {subtopics.map((s) => {
          const label = isJA ? s.name_ja : s.name_en;
          return (
            <button
              key={s.subtopic_id}
              onClick={() => onSelect && onSelect(s.subtopic_id)}
              style={{
                textAlign: "left",
                border: "1px solid #ddd",
                borderRadius: 10,
                padding: "14px 16px",
                background: "white",
                cursor: "pointer",
                boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 600 }}>{label}</div>
              <div style={{ fontSize: 12, color: "#666" }}>
                {isJA ? s.name_en : s.name_ja}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

