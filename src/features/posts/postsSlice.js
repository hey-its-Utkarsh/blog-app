import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  posts: JSON.parse(localStorage.getItem("posts")) || [],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: (state, action) => {
      const newPost = {
        id: uuidv4(),
        title: action.payload.title,
        category: action.payload.category,
        content: action.payload.content,
        likes: 0,
      };

      state.posts.push(newPost);
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },

    deletePost: (state, action) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },

    editPost: (state, action) => {
      const index = state.posts.findIndex(
        (post) => post.id === action.payload.id,
      );

      if (index !== -1) {
        state.posts[index] = action.payload;
        localStorage.setItem("posts", JSON.stringify(state.posts));
      }
    },

    likePost: (state, action) => {
      const post = state.posts.find((post) => post.id === action.payload);

      if (post) {
        post.likes += 1;
        localStorage.setItem("posts", JSON.stringify(state.posts));
      }
    },
  },
});

export const { addPost, deletePost, editPost, likePost } = postsSlice.actions;

export default postsSlice.reducer;
