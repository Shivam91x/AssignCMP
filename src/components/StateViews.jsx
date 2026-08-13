export function Loading() {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" />
      <div className="state-box__title">Loading tasks…</div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box" role="alert">
      <div className="state-box__title">Something went wrong</div>
      <p>{message || "Failed to load tasks."}</p>
      <button className="btn btn-primary" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="state-box">
      <div className="state-box__title">No tasks yet</div>
      <p>Add your first task above to get started.</p>
    </div>
  );
}
