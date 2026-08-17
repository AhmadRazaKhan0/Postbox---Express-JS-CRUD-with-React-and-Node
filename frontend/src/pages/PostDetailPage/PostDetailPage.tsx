import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import type { Post } from "../../types/post";
import DateStamp from "../../components/DateStamp/DateStamp";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";
import { formatDate, formatTime, formatWeekday } from "../../utils/formatDate";
import "./PostDetailPage.scss";

interface PostDetailPageProps {
  getPost: (id: string) => Post | undefined;
  removePost: (id: string) => Promise<void>;
}

function PostDetailPage({ getPost, removePost }: PostDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const post = id ? getPost(id) : undefined;

  if (!post) {
    return <Navigate to="/not-found" replace />;
  }

  const handleDelete = async () => {
    await removePost(post.id);
    navigate("/");
  };

  const wasEdited = post.updatedAt !== post.createdAt;

  return (
    <article className="post-detail">
      <Link to="/" className="post-detail__back">
        ← Back to all posts
      </Link>

      <header className="post-detail__header">
        <DateStamp iso={post.createdAt} />
        <div>
          <h1 className="post-detail__title">{post.title}</h1>
          <p className="post-detail__meta">
            {formatWeekday(post.createdAt)}, {formatDate(post.createdAt)}
          </p>
          {wasEdited && (
            <p className="post-detail__meta post-detail__meta--muted">
              Edited {formatWeekday(post.updatedAt)}, {formatDate(post.updatedAt)} at{" "}
              {formatTime(post.updatedAt)}
            </p>
          )}
        </div>
      </header>

      <div className="post-detail__content">
        {post.content.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <footer className="post-detail__actions">
        <Link to={`/posts/${post.id}/edit`} className="post-detail__btn post-detail__btn--primary">
          Edit post
        </Link>
        <button
          type="button"
          className="post-detail__btn post-detail__btn--ghost"
          onClick={() => setConfirmOpen(true)}
        >
          Delete post
        </button>
      </footer>

      {confirmOpen && (
        <ConfirmDialog
          title="Delete this post?"
          message="This can't be undone. The post will be removed for good."
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </article>
  );
}

export default PostDetailPage;
