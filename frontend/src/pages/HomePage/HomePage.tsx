import { useState } from "react";
import type { Post, PostInput } from "../../types/post";
import PostForm from "../../components/PostForm/PostForm";
import PostList from "../../components/PostList/PostList";
import Loader from "../../components/Loader/Loader";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import "./HomePage.scss";

interface HomePageProps {
  posts: Post[];
  isLoading: boolean;
  addPost: (input: PostInput) => Promise<void>;
  removePost: (id: string) => Promise<void>;
}

function HomePage({ posts, isLoading, addPost, removePost }: HomePageProps) {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const confirmDelete = async () => {
    if (pendingDeleteId) {
      await removePost(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="home-page">
      <section className="home-page__composer">
        <h1 className="home-page__heading">Write a new post</h1>
        <p className="home-page__lead">
          Share a thought, a note, or something worth remembering.
        </p>
        <PostForm submitLabel="Publish post" onSubmit={addPost} />
      </section>

      <section className="home-page__list">
        <div className="home-page__list-header">
          <h2 className="home-page__list-heading">All posts</h2>
          <span className="home-page__count">{posts.length}</span>
        </div>

        {isLoading ? <Loader /> : <PostList posts={posts} onDelete={setPendingDeleteId} />}
      </section>

      {pendingDeleteId && (
        <ConfirmDialog
          title="Delete this post?"
          message="This can't be undone. The post will be removed for good."
          onConfirm={confirmDelete}
          onCancel={() => setPendingDeleteId(null)}
        />
      )}
    </div>
  );
}

export default HomePage;
