import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudentLayout } from "./components/StudentLayout";
import { AdminLayout } from "./components/AdminLayout";

// Общие страницы
import { LoginPage } from "./pages/LoginPage";
import { TestingPage } from "./pages/TestingPage";
import { StatsPage } from "./pages/StatsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Страницы администратора
import { AdminMain } from "./pages/admin/AdminMain";
import { AdminTests } from "./pages/admin/AdminTests";
import { AdminUsers } from "./pages/admin/AdminUsers";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        
        {/* Профиль, содержащий все прошлые задания по книгам */}
        <Route path="/student" element={<StudentLayout />}>
          <Route path="tests" element={<TestingPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* Админка (текущее задание) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminMain />} />
          <Route path="tests" element={<AdminTests />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;