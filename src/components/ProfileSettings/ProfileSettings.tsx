import { useState, type ChangeEvent } from "react";
import styled from "@emotion/styled";

type Theme = "light" | "dark";

const Box = styled.div`margin-top: 40px; padding: 20px; background: white; border-radius: 8px; border: 1px solid #ccc;`;
const Field = styled.div`margin-bottom: 12px; display: flex; flex-direction: column; gap: 4px;`;

export function ProfileSettings() {
  const [displayName, setDisplayName] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<Theme>("light");
  const [fontSize, setFontSize] = useState(16);
  const [description, setDescription] = useState("");
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);

  const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value);

  const handleReset = () => {
    setDisplayName(undefined);
    setTheme("light");
    setFontSize(16);
    setDescription("");
    setIsPreviewVisible(true);
  };

  return (
    <Box>
      <h2>Настройки профиля</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400, marginTop: 16 }}>
        <Field>
          <label>Имя:</label>
          <input value={displayName ?? ""} onChange={(e) => setDisplayName(e.target.value || undefined)} />
        </Field>
        <Field>
          <label>Тема:</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option value="light">Светлая</option>
            <option value="dark">Тёмная</option>
          </select>
        </Field>
        <Field>
          <label>Размер текста (12-30):</label>
          <input type="number" min="12" max="30" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
        </Field>
        <Field>
          <label>Описание:</label>
          <textarea value={description} onChange={handleDescriptionChange} />
        </Field>
        <button onClick={() => setIsPreviewVisible(prev => !prev)} style={{ padding: 8 }}>
          {isPreviewVisible ? "Скрыть просмотр" : "Показать просмотр"}
        </button>
        <button onClick={handleReset} style={{ padding: 8, color: "red" }}>Сбросить настройки</button>
      </div>
      {isPreviewVisible && (
        <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc", background: theme === "dark" ? "#333" : "#fff", color: theme === "dark" ? "#fff" : "#000" }}>
          <h3>Предпросмотр</h3>
          <p>Имя: {displayName ?? "Имя не указано"}</p>
          <p>Тема: {theme === "light" ? "Светлая" : "Тёмная"}</p>
          <p style={{ fontSize: `${fontSize}px` }}>Описание: {description || "Описание не добавлено"}</p>
        </div>
      )}
    </Box>
  );
}