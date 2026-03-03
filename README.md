# React + Redux Blog Application

A fully functional Blog Post Application built using **React**, **Redux Toolkit**, and **Context API**.  
The application supports full CRUD operations and is containerized using **Docker** and deployed on **Microsoft Azure**.

---

## 🚀 Live Application

Deployed URL:https://blog-app-mod2-c5b3c6feadfrhwg5.centralindia-01.azurewebsites.net/

---

## 🛠️ Tech Stack

### Frontend

- React (Vite)
- Redux Toolkit
- React Router DOM
- Context API
- Tailwind CSS

### Deployment

- Docker (Multi-stage build)
- Nginx
- Azure Container Registry (ACR)
- Azure App Service (Linux Container)

---

## 📌 Functional Requirements Implemented

✔ Display list of blog posts  
✔ View blog post details  
✔ Add new blog post  
✔ Edit existing blog post  
✔ Delete blog post (with confirmation)  
✔ Like blog post  
✔ Back navigation to Home  
✔ Dark / Light theme toggle

---

## 🧠 State Management Architecture

### 🔴 Redux (Global State Management)

Redux Toolkit is used to manage:

- Blog post data
- Add / Edit / Delete operations
- Like functionality
- Persistent state via LocalStorage

**Reason:**  
Blog posts are shared across multiple pages. Therefore, centralized global state management is required.

---

### 🟢 Context API (Cross-cutting Concern)

Context API is used for:

- Theme management (Dark / Light mode)

**Reason:**  
Theme affects the entire UI but is unrelated to blog business logic.  
Using Context keeps UI concerns separate from global data.

---

## 💾 Data Persistence

- Blog data is stored in **LocalStorage**
- Data persists across page refresh
- Unique IDs generated using UUID

---

## 📂 Project Structure

src/
│
├── app/
│ └── store.js
│
├── features/
│ └── posts/
│ └── postsSlice.js
│
├── pages/
│ ├── HomePage.jsx
│ ├── AddPostPage.jsx
│ ├── EditPostPage.jsx
│ └── PostDetailPage.jsx
│
├── components/
│ ├── Header.jsx
│ └── PostForm.jsx
│
├── context/
│ └── ThemeContext.jsx
│
└── App.jsx
