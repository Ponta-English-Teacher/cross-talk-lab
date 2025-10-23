"use client";

import { useState } from "react";
import ThemeSelector from "./components/ThemeSelector";
import SubtopicSelector from "./components/SubtopicSelector";
import QuestionDisplay from "./components/QuestionDisplay";
import topicsData from "./_data/topics.json";

export default function Page() {
  const [language, setLanguage] = useState("en");
  const [themeId, setThemeId] = useState(null);
  const [subtopicId, setSubtopicId] = useState(null);

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === "en" ? "ja" : "en"));
  };

  const currentTheme = topicsData.find((t) => t.theme_id === themeId);
  const currentSubtopic = currentTheme?.subtopics.find(
    (s) => s.subtopic_id === subtopicId
  );

  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <div style={{ textAlign: "right", marginBottom: 10 }}>
        <button
          onClick={handleLanguageToggle}
          style={{
            background: "#f5f5f5",
            border: "1px solid #ccc",
            borderRadius: 6,
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          {language === "en" ? "日本語" : "English"}
        </button>
      </div>

      {!themeId && (
        <ThemeSelector
          themes={topicsData}
          language={language}
          onSelect={setThemeId}
        />
      )}

      {themeId && !subtopicId && currentTheme && (
        <SubtopicSelector
          subtopics={currentTheme.subtopics}
          language={language}
          onSelect={setSubtopicId}
          onBack={() => setThemeId(null)}
        />
      )}

      {themeId && subtopicId && currentSubtopic && (
        <QuestionDisplay
          subtopic={currentSubtopic}
          language={language}
          onBack={() => setSubtopicId(null)}
          onReset={() => {
            setSubtopicId(null);
            setThemeId(null);
          }}
        />
      )}
    </main>
  );
}

