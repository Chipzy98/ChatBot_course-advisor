// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\src\App.tsx

import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-white px-4 py-3 shadow">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link to="/" className="font-bold text-green-700">
            Course Advisor
          </Link>

          <div className="flex gap-4 text-sm">
            <Link to="/">Chat</Link>
            <Link to="/admin">Teach Bot</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}