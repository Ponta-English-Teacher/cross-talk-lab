"use client";

export default function ThemeSelector({ themes = [], language = "en", onSelect }) {
  const isJA = language === "ja";

  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "16px 20px" }}>
      <h1 style={{ fontSize: 24, margin: "8px 0" }}>
        {isJA ? "トピックを選んでください" : "Choose a Topic"}
      </h1>
      <p style={{ color: "#555", margin: "0 0 16px" }}>
        {isJA
          ? "まずは大きなテーマを選びます。あとでサブトピックを選び、5つの質問が表示されます。"
          : "Start by choosing a broad theme. You’ll pick a subtopic next and see five questions."}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {themes.map((t) => {
          const label = isJA ? t.theme_ja : t.theme_en;
          return (
            <button
              key={t.theme_id}
              onClick={() => onSelect && onSelect(t.theme_id)}
              style={{
                textAlign: "left",
                border: "1px solid #ddd",
                borderRadius: 10,
                padding: "14px 16px",
                background: "white",
                cursor: "pointer",
                boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  onSelect && onSelect(t.theme_id);
                }
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
                {label}
              </div>
              <div style={{ fontSize: 12, color: "#666" }}>
                {isJA ? t.theme_en : t.theme_ja}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

