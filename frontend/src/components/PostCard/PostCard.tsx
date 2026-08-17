import { Link } from "react-router-dom";
import type { Post } from "../../types/post";
import DateStamp from "../DateStamp/DateStamp";
import "./PostCard.scss";

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

function PostCard({ post, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <DateStamp iso={post.createdAt} />

      <div className="post-card__body">
        <Link to={`/posts/${post.id}`} className="post-card__title">
          {post.title}
        </Link>
        <p className="post-card__excerpt">{post.content}</p>

        {post.synced === false && (
          <span className="post-card__badge">Saved on this device only</span>
        )}

        <div className="post-card__actions">
          <Link to={`/posts/${post.id}`} className="post-card__link">
            Read
          </Link>
          <Link to={`/posts/${post.id}/edit`} className="post-card__link">
            Edit
          </Link>
          <button
            type="button"
            className="post-card__link post-card__link--danger"
            onClick={() => onDelete(post.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
