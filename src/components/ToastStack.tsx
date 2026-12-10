import { usePlayer } from "../context/PlayerContext";
import { Icon } from "./Icon";

export function ToastStack() {
  const { toasts, dismissToast } = usePlayer();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.kind}`} role="status">
          <div className="toast-icon">
            <Icon name={toast.icon} size={20} />
          </div>
          <div className="toast-copy">
            <strong>{toast.title}</strong>
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
