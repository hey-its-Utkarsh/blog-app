import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postsSlice";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

function AddPostPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddPost = (data) => {
    dispatch(addPost(data));
    navigate("/");
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Add New Post
      </h1>

      <PostForm onSubmit={handleAddPost} />
    </div>
  );
}

export default AddPostPage;
