import { useEffect, useRef, useState } from 'react';
import { toast as toastService } from '../services/toast';

const DURATION = 4000;
const MAX_TOASTS = 5;

const ICONS = {
  success: 'bi-check-circle-fill',
  error:   'bi-x-circle-fill',
  warning: 'bi-exclamation-triangle-fill',
  info:    'bi-info-circle-fill',
};

function ToastItem({ item, onRemove }) {
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef(null);

  const dismiss = () => {
    setExiting(true);
    setTimeout(() => onRemove(item.id), 320);
  };

  useEffect(() => {
    timerRef.current = setTimeout(dismiss, DURATION);
    return () => clearTimeout(timerRef.current);
  }, []);

  const pause  = () => clearTimeout(timerRef.current);
  const resume = () => { timerRef.current = setTimeout(dismiss, DURATION); };

  return (
    <div
      className={`toast-item toast-${item.type} ${exiting ? 'toast-exit' : ''}`}
      role="alert"
      aria-live="assertive"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="toast-icon">
        <i className={`bi ${ICONS[item.type]}`} />
      </div>
      <div className="toast-body">
        {item.title && <p className="toast-title">{item.title}</p>}
        <p className="toast-message">{item.message}</p>
      </div>
      <button className="toast-close" type="button" onClick={dismiss} aria-label="Dismiss">
        <i className="bi bi-x-lg" />
      </button>
      <div className="toast-progress">
        <div className="toast-progress-bar" style={{ animationDuration: `${DURATION}ms` }} />
      </div>
    </div>
  );
}

function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    return toastService.subscribe((t) => {
      setToasts((prev) => [...prev.slice(-(MAX_TOASTS - 1)), t]);
    });
  }, []);

  const remove = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  if (!toasts.length) return null;

  return (
    <div className="toast-stack" aria-label="Notifications">
      {toasts.map((t) => (
        <ToastItem key={t.id} item={t} onRemove={remove} />
      ))}
    </div>
  );
}

export default ToastContainer;
