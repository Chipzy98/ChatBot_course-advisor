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
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        location.pathname === path
          ? "bg-blue-600 text-white shadow-md"
          : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/80 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md">
            ✈️
          </div>

          <div>
            <h1 className="text-lg font-extrabold leading-none text-gray-900">
              TravelMate
            </h1>
            <p className="text-xs text-gray-500">AI Travel Assistant</p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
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
