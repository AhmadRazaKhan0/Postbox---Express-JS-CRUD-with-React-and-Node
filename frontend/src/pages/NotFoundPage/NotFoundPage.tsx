import { Link } from "react-router-dom";
import "./NotFoundPage.scss";

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <span className="not-found-page__seal" aria-hidden="true">✕</span>
      <h1 className="not-found-page__title">Post not found</h1>
      <p className="not-found-page__text">
        This one might have been deleted, or the address is off by a letter.
      </p>
      <Link to="/" className="not-found-page__link">
        Back to all posts
      </Link>
    </div>
  );
}

export default NotFoundPage;
