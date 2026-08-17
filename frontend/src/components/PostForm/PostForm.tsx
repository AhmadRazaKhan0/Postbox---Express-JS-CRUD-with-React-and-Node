import { useState, type FormEvent } from "react";
import type { PostInput } from "../../types/post";
import "./PostForm.scss";

interface PostFormProps {
  initialTitle?: string;
  initialContent?: string;
  submitLabel: string;
  onSubmit: (input: PostInput) => Promise<void> | void;
  onCancel?: () => void;
}

function PostForm({
  initialTitle = "",
  initialContent = "",
  submitLabel,
  onSubmit,
  onCancel,
}: PostFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleError = touched && !title.trim() ? "Give your post a title." : "";
  const contentError = touched && !content.trim() ? "Write something in the body." : "";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);

    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ title, content });
      setTitle("");
      setContent("");
      setTouched(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="post-form__field">
        <label htmlFor="post-title" className="post-form__label">
          Title
        </label>
        <input
          id="post-title"
          className="post-form__input"
          type="text"
          value={title}
          maxLength={120}
          placeholder="What's this about?"
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? "post-title-error" : undefined}
        />
        {titleError && (
          <span id="post-title-error" className="post-form__error">
            {titleError}
          </span>
        )}
      </div>

      <div className="post-form__field">
        <label htmlFor="post-content" className="post-form__label">
          Body
        </label>
        <textarea
          id="post-content"
          className="post-form__textarea"
          value={content}
          rows={6}
          placeholder="Write your post here..."
          onChange={(e) => setContent(e.target.value)}
          aria-invalid={Boolean(contentError)}
          aria-describedby={contentError ? "post-content-error" : undefined}
        />
        {contentError && (
          <span id="post-content-error" className="post-form__error">
            {contentError}
          </span>
        )}
      </div>

      <div className="post-form__actions">
        {onCancel && (
          <button
            type="button"
            className="post-form__btn post-form__btn--ghost"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="post-form__btn post-form__btn--primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default PostForm;
