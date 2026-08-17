import { Route, Routes } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage/HomePage";
import PostDetailPage from "./pages/PostDetailPage/PostDetailPage";
import EditPostPage from "./pages/EditPostPage/EditPostPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import { usePosts } from "./hooks/usePosts";
import "./App.scss";

function App() {
  const { posts, isLoading, isOffline, addPost, editPost, removePost, getPost } =
    usePosts();

  return (
    <>
      <Header isOffline={isOffline} />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                posts={posts}
                isLoading={isLoading}
                addPost={addPost}
                removePost={removePost}
              />
            }
          />
          <Route
            path="/posts/:id"
            element={<PostDetailPage getPost={getPost} removePost={removePost} />}
          />
          <Route
            path="/posts/:id/edit"
            element={<EditPostPage getPost={getPost} editPost={editPost} />}
          />
          <Route path="/not-found" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Postbox — every post is saved on this device and synced to the server.</p>
      </footer>
    </>
  );
}

export default App;
