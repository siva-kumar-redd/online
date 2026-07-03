function LoadingSpinner({ text = 'Loading content...' }) {
  return (
    <div className="loading-state py-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 text-muted">{text}</p>
    </div>
  );
}

export default LoadingSpinner;
