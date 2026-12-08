import styled from "@emotion/styled";
import { type Book, type BookStatus } from "../../types/book";

const Card = styled.article`
  border: 1px solid #ccc;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  display: flex;
  gap: 16px;
  position: relative;
  background: white;
`;

const Cover = styled.div<{ status: BookStatus }>`
  padding: 20px;
  text-align: center;
  font-weight: bold;
  border-radius: 4px;
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ status }) => {
    if (status === "done") return "linear-gradient(to bottom, #ff7e5f, #feb47b)";
    if (status === "reading") return "linear-gradient(to bottom, #f5e6cc, #d4b595)";
    return "linear-gradient(to bottom, #a18cd1, #fbc2eb)";
  }};
`;

const CoverTitle = styled.span<{ length: number }>`
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${({ length }) => {
    if (length > 40) return "8px";
    if (length > 28) return "10px";
    if (length > 16) return "12px";
    return "16px";
  }};
`;

const Title = styled.h3`margin: 0 0 8px 0;`;
const Author = styled.p`margin: 0 0 12px 0; color: #555;`;

const Badge = styled.span<{ status: BookStatus }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 8px;
  color: ${({ status }) => status === "done" ? "#155724" : status === "reading" ? "#856404" : "#004085"};
  background-color: ${({ status }) => status === "done" ? "#d4edda" : status === "reading" ? "#fff3cd" : "#cce5ff"};

  &::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 6px;
    background-color: ${({ status }) => status === "done" ? "#28a745" : status === "reading" ? "#ffc107" : "#007bff"};
  }
`;

const Info = styled.p`margin: 4px 0; font-size: 14px;`;
const Stars = styled.span`color: #f5a623;`;

const DeleteButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 38px;
  height: 38px;
  padding: 0;
  font-size: 18px;
  background-color: #f4f4f4;
  border: 1px solid #ded6cc;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover { background-color: #f3e9dd; }
  &:active { background-color: #e8d8c6; }
  &:focus-visible { outline: 2px solid #8b735f; outline-offset: 2px; }
`;

interface BookCardProps {
  book: Book;
  deleteBook: (id: number) => void;
}

const statusText: Record<string, string> = {
  want: "Хочу прочитать",
  reading: "Читаю",
  done: "Прочитано",
};

export function BookCard({ book, deleteBook }: BookCardProps) {
  const rating = book.rating || 0;
  const stars = "★".repeat(rating);

  return (
    <Card>
      <Cover status={book.status}>
        <CoverTitle length={book.title.length}>{book.title}</CoverTitle>
      </Cover>
      <div>
        <Title>{book.title}</Title>
        <Author>{book.author}</Author>
        <Badge status={book.status}>{statusText[book.status]}</Badge>
        {book.status === "done" ? (
          <>
            <Info>Оценка: <Stars>{stars}</Stars> {rating}/5</Info>
            {book.note && <Info>Заметка: {book.note}</Info>}
          </>
        ) : (
          <Info>Оценка будет доступна после прочтения</Info>
        )}
      </div>
      <DeleteButton type="button" aria-label="Удалить книгу" onClick={() => deleteBook(book.id)}>
        🗑️
      </DeleteButton>
    </Card>
  );
}