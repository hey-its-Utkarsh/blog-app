import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
        >
          Blog App
        </Link>

        <div className="flex gap-4">
          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>

          <Link
            to="/add"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-md"
          >
            + New Post
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
