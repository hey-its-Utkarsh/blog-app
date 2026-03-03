import { useState } from "react";

function PostForm({ onSubmit, initialData = {} }) {
  const [title, setTitle] = useState(initialData.title || "");
  const [category, setCategory] = useState(initialData.category || "");
  const [content, setContent] = useState(initialData.content || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !category || !content) {
      alert("All fields are required");
      return;
    }

    if (initialData.id) {
      onSubmit({
        id: initialData.id,
        title,
        category,
        content,
        likes: initialData.likes,
      });
    } else {
      onSubmit({
        title,
        category,
        content,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto mt-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl rounded-2xl p-10 transition"
    >
      {/* Title */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold text-gray-800 dark:text-white">
          Title
        </label>
        <input
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold text-gray-800 dark:text-white">
          Category
        </label>
        <input
          type="text"
          placeholder="Enter blog category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Content */}
      <div className="mb-8">
        <label className="block mb-2 font-semibold text-gray-800 dark:text-white">
          Content
        </label>
        <textarea
          rows="6"
          placeholder="Write your blog content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition shadow-md"
        >
          Submit
        </button>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white transition shadow-md"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default PostForm;
