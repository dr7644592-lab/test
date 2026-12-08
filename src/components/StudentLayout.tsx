import { Outlet } from "react-router-dom";
import styled from "@emotion/styled";

const LayoutWrapper = styled.div`display: flex; min-height: 100vh;`;
const Sidebar = styled.aside`width: 250px; background-color: #f4f4f4; padding: 20px; border-right: 1px solid #ddd;`;
const Content = styled.main`flex: 1; padding: 20px;`;

export function StudentLayout() {
  return (
    <LayoutWrapper>
      <Sidebar><h2>Меню студента</h2></Sidebar>
      <Content><Outlet /></Content>
    </LayoutWrapper>
  );
}