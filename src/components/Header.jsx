import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div className="flex justify-between items-center p-4 bg-blue-600 dark:bg-gray-800 text-white">
      <Link to="/" className="text-xl font-bold">
        Blog App
      </Link>

      <div className="flex gap-4">
        <button
          onClick={() => setDark(!dark)}
          className="bg-white dark:bg-gray-700 dark:text-white text-black px-3 py-1 rounded transition"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

        <Link
          to="/add"
          className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white transition"
        >
          New Post
        </Link>
      </div>
    </div>
  );
}

export default Header;
