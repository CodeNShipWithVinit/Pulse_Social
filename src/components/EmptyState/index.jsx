import "./index.css";

/**
 * EmptyState
 * Generic empty/zero-results UI with icon, message, and optional action button.
 */
export default function EmptyState({ icon = "🔍", title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <span className="empty-state__icon" aria-hidden="true">{icon}</span>
      <h3 className="empty-state__title">{title}</h3>
      {message && <p className="empty-state__message">{message}</p>}
      {actionLabel && onAction && (
        <button className="empty-state__action" onClick={onAction}>{actionLabel}</button>
      )}
    </div>
  );
}
