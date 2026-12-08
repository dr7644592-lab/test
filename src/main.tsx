import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Запуск старых консольных демо
import "./homework";
import "./bookDemo";
import "./practice/book-formats/demo";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);