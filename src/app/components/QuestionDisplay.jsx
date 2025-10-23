"use client";

export default function QuestionDisplay({ subtopic, language = "en", onBack, onReset }) {
  const isJA = language === "ja";
  const qList = isJA ? subtopic.questions_ja : subtopic.questions_en;

  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "16px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <button
          onClick={onBack}
          style={{
            padding: "6px 12px",
            background: "#f5f5f5",
            borderRadius: 6,
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          ← {isJA ? "サブトピックに戻る" : "Back"}
        </button>
        <button
          onClick={onReset}
          style={{
            padding: "6px 12px",
            background: "#f5f5f5",
            borderRadius: 6,
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          {isJA ? "最初に戻る" : "Start Over"}
        </button>
      </div>

      <h2 style={{ fontSize: 22, margin: "8px 0" }}>
        {isJA ? subtopic.name_ja : subtopic.name_en}
      </h2>
      <p style={{ color: "#666", marginBottom: 20 }}>
        {isJA
          ? "以下の5つの質問を使って、ペアやグループで話し合ってみましょう。"
          : "Discuss these five questions with your partner or group."}
      </p>

      <ol style={{ lineHeight: 1.6 }}>
        {qList.map((q, idx) => (
          <li key={idx} style={{ marginBottom: 12 }}>
            {q}
          </li>
        ))}
      </ol>

      <footer style={{ marginTop: 32, fontSize: 12, color: "#999", textAlign: "center" }}>
        Made by Hitoshi Eguchi @ Hokusei Gakuen University
      </footer>
    </div>
  );
}

