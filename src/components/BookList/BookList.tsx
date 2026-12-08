import styled from "@emotion/styled";
import { type Book } from "../../types/book";
import { BookCard } from "../BookCard/BookCard";

const Section = styled.section`margin-bottom: 24px;`;
const SectionTitle = styled.h2`margin-bottom: 16px;`;
const List = styled.ul`list-style: none; padding: 0; margin: 0;`;
const EmptyMessage = styled.p`color: #666; font-style: italic;`;

interface BookListProps {
  books: Book[];
  deleteBook: (id: number) => void;
}

export function BookList({ books, deleteBook }: BookListProps) {
  return (
    <Section>
      <SectionTitle>Мои книги</SectionTitle>
      {books.length === 0 ? (
        <EmptyMessage>Книг пока нет</EmptyMessage>
      ) : (
        <List>
          {books.map((book) => (
            <li key={book.id}>
              <BookCard book={book} deleteBook={deleteBook} />
            </li>
          ))}
        </List>
      )}
    </Section>
  );
}