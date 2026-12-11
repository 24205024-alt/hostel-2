import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HostelProvider } from "./context/HostelContext";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import RoomsPage from "./pages/RoomsPage";
import BookPage from "./pages/BookPage";
import MyStayPage from "./pages/MyStayPage";
import MessPage from "./pages/MessPage";
import SupportPage from "./pages/SupportPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  return (
    <HostelProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/my-stay" element={<MyStayPage />} />
            <Route path="/mess" element={<MessPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HostelProvider>
  );
}
