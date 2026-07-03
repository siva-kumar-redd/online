function AlertMessage({ variant = 'info', message }) {
  if (!message) return null;
  return (
    <div className={`alert alert-${variant} rounded-3`} role="alert">
      {message}
    </div>
  );
}

export default AlertMessage;
