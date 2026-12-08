import { useState, type FormEvent } from "react";
import styled from "@emotion/styled";
import { type Book, type BookStatus } from "../../types/book";

const Form = styled.form`display: flex; flex-direction: column; gap: 12px; background: white; padding: 20px; border-radius: 8px; border: 1px solid #ccc;`;
const Field = styled.div`display: flex; flex-direction: column; gap: 4px;`;
const Error = styled.p`color: red; font-size: 14px; margin: 0;`;
const Button = styled.button`padding: 8px 16px; cursor: pointer; background: #1672f7; color: white; border: none; border-radius: 4px;`;

interface BookFormProps {
  addBook: (book: Omit<Book, "id">) => void;
}

export function BookForm({ addBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<BookStatus>("want");
  const [rating, setRating] = useState("5");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError("Заполните название и автора");
      return;
    }
    setError("");
    addBook({
      title, author, status,
      rating: status === "done" ? Number(rating) : undefined,
      note: status === "done" ? note : undefined,
    });
    setTitle(""); setAuthor(""); setStatus("want"); setRating("5"); setNote("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h3>Добавить книгу</h3>
      {error && <Error>{error}</Error>}
      <Field><label>Название</label><input value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
      <Field><label>Автор</label><input value={author} onChange={(e) => setAuthor(e.target.value)} /></Field>
      <Field>
        <label>Статус</label>
        <select value={status} onChange={(e) => setStatus(e.target.value as BookStatus)}>
          <option value="want">Хочу прочитать</option>
          <option value="reading">Читаю сейчас</option>
          <option value="done">Прочитано</option>
        </select>
      </Field>
      {status === "done" && (
        <>
          <Field><label>Оценка (1-5)</label><input type="number" min="1" max="5" value={rating} onChange={(e) => setRating(e.target.value)} /></Field>
          <Field><label>Заметка</label><textarea value={note} onChange={(e) => setNote(e.target.value)} /></Field>
        </>
      )}
      <Button type="submit">Добавить</Button>
    </Form>
  );
}