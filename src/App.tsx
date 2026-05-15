import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";

function Navbar() {
  const location = useLocation();

  const navLink = (path: string, label: string) => (
    <Link
      to={path}
      className={`relative px-3 py-2 text-sm font-medium transition ${
        location.pathname === path
          ? "text-blue-700"
          : "text-gray-600 hover:text-blue-600"
      }`}
    >
      {label}

      {location.pathname === path && (
        <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-blue-600"></span>
      )}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-extrabold text-gray-900"
        >
          ✈️
          <span className="bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
            TravelMate
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          {navLink("/", "Chat")}
          {navLink("/admin", "Teach Bot")}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}