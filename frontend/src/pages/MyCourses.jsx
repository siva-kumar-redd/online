import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import AlertMessage from '../components/AlertMessage.jsx';
import { getMyCourses, unenrollCourse } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';

function MyCourses() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unenrollingId, setUnenrollingId] = useState(null);

  useEffect(() => {
    async function loadEnrolledCourses() {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getMyCourses(user.id);
        setCourses(data || []);
      } catch (err) {
        setError(
          err?.response?.data?.message || err?.response?.data?.error || 'Unable to load your enrolled courses.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadEnrolledCourses();
  }, [user]);

  async function handleUnenroll(course) {
    if (!user?.id) return;
    setUnenrollingId(course.id);
    try {
      await unenrollCourse(course.id, user.id);
      setCourses((prev) => prev.filter((c) => c.id !== course.id));
      showToast(`You've unenrolled from "${course.title}".`, 'info');
    } catch (err) {
      showToast(err?.response?.data?.error || 'Unenroll failed. Please try again.', 'danger');
    } finally {
      setUnenrollingId(null);
    }
  }

  return (
    <main className="py-5">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
          <div>
            <h2 className="fw-bold">My Courses</h2>
            <p className="text-muted">Your enrolled courses are listed here. Continue learning from your dashboard.</p>
          </div>
          <Link to="/courses" className="btn btn-primary">Browse More Courses</Link>
        </div>

        {loading && <LoadingSpinner text="Fetching your courses..." />}
        {!loading && !user?.id && (
          <div className="card empty-state-card text-center mx-auto border-0 shadow-sm" style={{ maxWidth: '680px' }}>
            <div className="card-body">
              <div className="empty-state-icon mb-3">👋</div>
              <h5>Welcome to SivaEdutech</h5>
              <p className="text-muted mb-4">Please log in or register to see your enrolled courses and continue learning.</p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <Link to="/login" className="btn btn-primary">Login</Link>
                <Link to="/register" className="btn btn-outline-primary">Register</Link>
              </div>
            </div>
          </div>
        )}
        {error && <AlertMessage variant="danger" message={error} />}

        {!loading && user?.id && !error && courses.length === 0 && (
          <div className="card empty-state-card text-center mx-auto border-0 shadow-sm" style={{ maxWidth: '680px' }}>
            <div className="card-body">
              <div className="empty-state-icon mb-3">📚</div>
              <h5>No enrolled courses yet</h5>
              <p className="text-muted mb-4">Enroll in a course to see it appear here. Explore the course library and start learning.</p>
              <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
            </div>
          </div>
        )}

        {!loading && !error && courses.length > 0 && (
          <>
            <p className="text-muted mb-4">{courses.length} course{courses.length !== 1 ? 's' : ''} enrolled</p>
            <div className="row row-cols-1 row-cols-md-2 g-4">
              {courses.map((course, index) => (
                <div key={course.id || `${course.title}-${index}`} className="col">
                  <div className="card course-progress-card shadow-sm border-0 h-100">
                    <div className="row g-0 h-100">
                      <div className="col-md-4">
                        <img
                          src={course.image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=60'}
                          alt={course.title}
                          className="img-fluid rounded-start h-100 w-100 object-fit-cover"
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body d-flex flex-column h-100">
                          {course.category && (
                            <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill mb-2" style={{ width: 'fit-content' }}>
                              {course.category}
                            </span>
                          )}
                          <h5 className="card-title">{course.title}</h5>
                          <p className="card-text text-muted mb-3 small">{course.instructor || 'Instructor'}</p>
                          <div className="mb-3">
                            <div className="d-flex justify-content-between mb-1">
                              <span className="small">Progress</span>
                              <span className="small fw-semibold">{course.progress != null ? `${course.progress}%` : '0%'}</span>
                            </div>
                            <div className="progress" style={{ height: '8px' }}>
                              <div
                                className="progress-bar bg-primary"
                                role="progressbar"
                                style={{ width: `${course.progress ?? 0}%` }}
                                aria-valuenow={course.progress || 0}
                                aria-valuemin="0"
                                aria-valuemax="100"
                              />
                            </div>
                          </div>
                          <div className="mt-auto d-flex gap-2 flex-wrap">
                            <Link to="/courses" className="btn btn-primary btn-sm">Continue Learning</Link>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleUnenroll(course)}
                              disabled={unenrollingId === course.id}
                            >
                              {unenrollingId === course.id ? 'Unenrolling...' : 'Unenroll'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default MyCourses;
