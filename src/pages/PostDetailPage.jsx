import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deletePost, likePost } from "../features/posts/postsSlice";

function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const post = useSelector((state) =>
    state.posts.posts.find((p) => p.id === id),
  );

  if (!post) {
    return (
      <div className="text-center mt-20 text-gray-600 dark:text-gray-300">
        Post not found
      </div>
    );
  }

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "This action cannot be undone. Delete this post?",
    );

    if (confirmDelete) {
      dispatch(deletePost(id));
      navigate("/");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl rounded-2xl p-10 transition">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 px-4 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white transition"
      >
        ← Back to Home
      </button>

      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
        {post.title}
      </h1>

      <p className="text-gray-500 dark:text-gray-400 mb-6">{post.category}</p>

      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        {post.content}
      </p>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => dispatch(likePost(id))}
          className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-md"
        >
          👍 Like ({post.likes})
        </button>

        <button
          onClick={() => navigate(`/edit/${id}`)}
          className="px-5 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white transition shadow-md"
        >
          ✏ Edit
        </button>

        <button
          onClick={handleDelete}
          className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition shadow-md"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default PostDetailPage;
