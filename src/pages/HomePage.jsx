import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function HomePage() {
  const posts = useSelector((state) => state.posts.posts);

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        All Posts
      </h1>

      {posts.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          No posts yet. Click "New Post" to add one.
        </p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition rounded-xl p-6 mb-6"
          >
            <Link
              to={`/post/${post.id}`}
              className="text-xl font-semibold text-gray-900 dark:text-white hover:text-blue-500 transition"
            >
              {post.title}
            </Link>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {post.category}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default HomePage;
