import styled from "@emotion/styled";
import { type Book } from "../../types/book";

const StatsSection = styled.section`margin-bottom: 32px;`;
const StatsWrapper = styled.div`display: flex; gap: 16px;`;
const StatCard = styled.div`
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
  flex: 1;
  text-align: center;
  background: white;
`;
const Label = styled.div`font-size: 14px; color: #555; margin-bottom: 8px;`;
const Value = styled.div`font-size: 24px; font-weight: bold;`;

interface StatsProps { books: Book[]; }

export function Stats({ books }: StatsProps) {
  const total = books.length;
  const done = books.filter(b => b.status === "done").length;
  const reading = books.filter(b => b.status === "reading").length;
  const want = books.filter(b => b.status === "want").length;

  return (
    <StatsSection>
      <StatsWrapper>
        <StatCard><Label>Всего</Label><Value>{total}</Value></StatCard>
        <StatCard><Label>Прочитано</Label><Value>{done}</Value></StatCard>
        <StatCard><Label>Читаю</Label><Value>{reading}</Value></StatCard>
        <StatCard><Label>Хочу</Label><Value>{want}</Value></StatCard>
      </StatsWrapper>
    </StatsSection>
  );
}