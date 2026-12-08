import { useState } from "react";
import styled from "@emotion/styled";
import { type Book } from "../types/book";
import { initialBooks } from "../data/book";
import { BookList } from "../components/BookList/BookList";
import { Stats } from "../components/Stats/Stats";
import { BookForm } from "../components/BookForm/BookForm";
import { ProfileSettings } from "../components/ProfileSettings/ProfileSettings";
import { TaskStateDemo } from "../demos/TaskStateDemo";
import { WarehouseStatsDemo } from "../demos/WarehouseStatsDemo";

const PageWrapper = styled.div`padding-bottom: 40px;`;

export function ProfilePage() {
  const [books, setBooks] = useState<Book[]>(initialBooks);

  const deleteBook = (idBook: number) => {
    setBooks((arr) => arr.filter((b) => b.id !== idBook));
  };

  const addBook = (newBookData: Omit<Book, "id">) => {
    const newBook: Book = { ...newBookData, id: Date.now() };
    setBooks((arr) => [...arr, newBook]);
  };

  return (
    <PageWrapper>
      <Stats books={books} />
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <BookList books={books} deleteBook={deleteBook} />
        </div>
        <div style={{ flex: 1, minWidth: 300 }}>
          <BookForm addBook={addBook} />
        </div>
      </div>
      <ProfileSettings />
      <TaskStateDemo />
      <WarehouseStatsDemo />
    </PageWrapper>
  );
}