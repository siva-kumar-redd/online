import React from 'react';
import { FaStar, FaClock, FaUsers, FaBookmark, FaPlayCircle } from 'react-icons/fa';

function CourseCard({ course, onEnroll, showEnroll = false }) {
  const { title, description, instructor, price, image, level, category, label, rating, reviews, duration, students } = course;
  const courseImage = image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=60';
  const starCount = Math.round(rating || 5);

  return (
    <div className="card course-card h-100 border-0 overflow-hidden">
      <div className="position-relative overflow-hidden course-card-image">
        <img src={courseImage} alt={title} className="img-fluid w-100" />
        <div className="course-overlay">
          <button className="btn btn-play">
            <FaPlayCircle />
          </button>
        </div>
        {label && (
          <div className="course-badge">{label}</div>
        )}
        <button className="btn btn-wishlist">
          <FaBookmark />
        </button>
      </div>
      <div className="card-body d-flex flex-column p-4">
        <div className="course-meta mb-3">
          <span className="course-level">{level || 'Intermediate'}</span>
          <div className="course-rating d-flex align-items-center gap-1">
            <FaStar className="star-filled" />
            <span className="rating-value">{rating?.toFixed(1)}</span>
            <span className="rating-count">({reviews})</span>
          </div>
        </div>
        <h5 className="course-title mb-2">{title}</h5>
        <p className="course-description mb-3 flex-grow-1">{description?.substring(0, 100)}{description?.length > 100 ? '...' : ''}</p>
        
        <div className="course-stats d-flex gap-3 mb-3">
          {duration && (
            <div className="stat-item d-flex align-items-center gap-1">
              <FaClock className="stat-icon" />
              <span className="stat-text">{duration}</span>
            </div>
          )}
          {students && (
            <div className="stat-item d-flex align-items-center gap-1">
              <FaUsers className="stat-icon" />
              <span className="stat-text">{students}</span>
            </div>
          )}
        </div>

        <div className="course-instructor mb-3">
          <div className="instructor-avatar">
            <img src={`https://ui-avatars.com/api/?name=${instructor || 'Instructor'}&background=3b82f6&color=fff&size=40`} alt={instructor} />
          </div>
          <div className="instructor-info">
            <div className="instructor-label">Instructor</div>
            <div className="instructor-name">{instructor || 'TBA'}</div>
          </div>
        </div>

        <div className="course-footer mt-auto">
          <div className="course-price">
            <span className="price-current">₹{price}</span>
            {price && <span className="price-original">₹{Math.round(price * 1.5)}</span>}
          </div>
          <button
            className={`btn ${showEnroll ? 'btn-primary' : 'btn-outline-primary'} btn-sm w-100`}
            type="button"
            onClick={() => onEnroll && onEnroll(course)}
            disabled={!showEnroll}
          >
            {showEnroll ? 'Enroll Now' : 'View Course'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
