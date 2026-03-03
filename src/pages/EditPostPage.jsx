import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { editPost } from "../features/posts/postsSlice";
import PostForm from "../components/PostForm";

function EditPostPage() {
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

  const handleUpdate = (data) => {
    const confirmUpdate = window.confirm(
      "Are you sure you want to update this post?",
    );

    if (confirmUpdate) {
      dispatch(editPost(data));
      navigate("/"); // ✅ Go to home after update
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 px-4 py-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white transition"
      >
        ← Back to Home
      </button>

      <PostForm onSubmit={handleUpdate} initialData={post} />
    </div>
  );
}

export default EditPostPage;
