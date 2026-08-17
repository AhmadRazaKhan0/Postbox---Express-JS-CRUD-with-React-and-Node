import "./Loader.scss";

function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true" />
      <span>Loading posts…</span>
    </div>
  );
}

export default Loader;
