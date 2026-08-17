import { Navigate, useNavigate, useParams } from "react-router-dom";
import type { Post, PostInput } from "../../types/post";
import PostForm from "../../components/PostForm/PostForm";
import "./EditPostPage.scss";

interface EditPostPageProps {
  getPost: (id: string) => Post | undefined;
  editPost: (id: string, input: PostInput) => Promise<void>;
}

function EditPostPage({ getPost, editPost }: EditPostPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const post = id ? getPost(id) : undefined;

  if (!post || !id) {
    return <Navigate to="/not-found" replace />;
  }

  const handleSubmit = async (input: PostInput) => {
    await editPost(id, input);
    navigate(`/posts/${id}`);
  };

  return (
    <div className="edit-post-page">
      <h1 className="edit-post-page__heading">Edit post</h1>
      <p className="edit-post-page__lead">Update your title or body, then save.</p>
      <PostForm
        initialTitle={post.title}
        initialContent={post.content}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/posts/${id}`)}
      />
    </div>
  );
}

export default EditPostPage;
