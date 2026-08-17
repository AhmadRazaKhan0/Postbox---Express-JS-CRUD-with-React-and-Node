import "./EmptyState.scss";

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-state__seal" aria-hidden="true">✎</span>
      <h2 className="empty-state__title">Nothing posted yet</h2>
      <p className="empty-state__text">
        Write your first post above — it will stay right here, even after you
        close the tab.
      </p>
    </div>
  );
}

export default EmptyState;
