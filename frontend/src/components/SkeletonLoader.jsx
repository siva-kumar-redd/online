import React from 'react';

function SkeletonLoader({ count = 6 }) {
  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="col">
          <div className="skeleton-card p-4 rounded-4">
            <div className="skeleton-box mb-3"></div>
            <div className="skeleton-line mb-2"></div>
            <div className="skeleton-line skeleton-line-short mb-3"></div>
            <div className="d-flex gap-2 mb-3">
              <div className="skeleton-pill"></div>
              <div className="skeleton-pill"></div>
            </div>
            <div className="skeleton-line mb-2"></div>
            <div className="skeleton-line skeleton-line-medium mb-3"></div>
            <div className="d-flex justify-content-between align-items-center">
              <div className="skeleton-pill skeleton-pill-small"></div>
              <div className="skeleton-pill skeleton-pill-small"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonLoader;
