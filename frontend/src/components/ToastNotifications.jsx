import React from 'react';
import { useToast } from '../contexts/ToastContext.jsx';

function ToastNotifications() {
  const { toasts } = useToast();

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 2000 }}>
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast align-items-center text-bg-${toast.variant} border-0 show mb-2`} role="alert" aria-live="assertive" aria-atomic="true">
          <div className="d-flex">
            <div className="toast-body">{toast.message}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ToastNotifications;
