import { Outlet } from "react-router-dom";
import styled from "@emotion/styled";

const AdminWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  gap: 20px;
  padding: 20px;
  @media (max-width: 600px) { flex-direction: column; }
`;
const AdminSidebar = styled.aside`
  width: 250px;
  flex-shrink: 0;
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  @media (max-width: 600px) { width: 100%; }
`;
const AdminContent = styled.main`flex: 1; background-color: #fff; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef;`;

export function AdminLayout() {
  return (
    <AdminWrapper>
      <AdminSidebar>
        <h2>Панель администратора</h2>
        <p style={{ color: "#888", marginTop: "8px" }}>Заглушка для навигации</p>
      </AdminSidebar>
      <AdminContent><Outlet /></AdminContent>
    </AdminWrapper>
  );
}