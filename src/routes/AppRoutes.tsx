import { Routes, Route } from "react-router-dom";

import ChatPage from "../pages/ChatPage";
import MemoriesPage from "../pages/MemoriesPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatPage />} />

      <Route path="/memories" element={<MemoriesPage />} />
    </Routes>
  );
}
