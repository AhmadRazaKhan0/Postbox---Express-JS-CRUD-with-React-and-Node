import type { Post } from "../../types/post";
import PostCard from "../PostCard/PostCard";
import EmptyState from "../EmptyState/EmptyState";
import "./PostList.scss";

interface PostListProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

function PostList({ posts, onDelete }: PostListProps) {
  if (posts.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id}>
          <PostCard post={post} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}

export default PostList;
