import { CircleCheck, TriangleAlert, X } from "lucide-react";
export default function Toast({ toast, close }) {
  return (
    <div role="status" aria-live="polite" className="toast-wrap">
      {toast && (
        <div className="toast">
          {toast.error ? (
            <TriangleAlert className="bad" />
          ) : (
            <CircleCheck className="good" />
          )}
          {toast.message}
          <button
            className="icon-btn"
            onClick={close}
            aria-label="Dismiss notification"
          >
            <X />
          </button>
        </div>
      )}
    </div>
  );
}
