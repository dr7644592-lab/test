import styled from "@emotion/styled";
import { type ReactNode } from "react";

const TitleWrapper = styled.h1`font-size: 24px; margin-bottom: 16px; color: #111318;`;

export function PageTitle({ children }: { children: ReactNode }) {
  return <TitleWrapper>{children}</TitleWrapper>;
}