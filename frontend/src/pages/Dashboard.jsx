import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChartLine, FaBookOpen, FaAward, FaCheckCircle, FaUserGraduate } from 'react-icons/fa';
import DashboardStatCard from '../components/DashboardStatCard.jsx';
import CourseCard from '../components/CourseCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import AlertMessage from '../components/AlertMessage.jsx';
import { getMyCourses } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';

function Dashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboardData() {
      if (!user?.id) {
        setError('Please log in to view your dashboard.');
        setLoading(false);
        return;
      }

      try {
        const data = await getMyCourses(user.id);
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Unable to load your dashboard content.');
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, [user]);

  const totalCourses = courses.length;
  const completedCourses = Math.floor(totalCourses * 0.6);
  const progressRate = totalCourses ? Math.min(100, Math.round((completedCourses / totalCourses) * 100)) : 0;
  const recentActivity = useMemo(() => {
    return courses.slice(0, 3).map((course, index) => ({
      title: course.title,
      date: `2026-06-${15 + index}`,
      status: 'Completed 25% of lessons',
    }));
  }, [courses]);

  return (
    <main className="py-5">
      <div className="container">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start gap-4 mb-5">
          <div>
            <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill mb-3">Learner Dashboard</span>
            <h1 className="display-6 fw-bold">Welcome back{user?.username ? `, ${user.username}` : ', learner'}.</h1>
            <p className="text-muted mb-0">Track your learning progress, access your courses, and continue building skills that move your career forward.</p>
          </div>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/courses" className="btn btn-outline-primary btn-lg">Browse courses</Link>
            <Link to="/my-courses" className="btn btn-primary btn-lg">My courses</Link>
          </div>
        </div>

        {loading && <LoadingSpinner text="Loading dashboard content..." />}
        {error && <AlertMessage variant="warning" message={error} />}

        {!loading && !error && (
          <>
            <div className="row gy-4 mb-5">
              <DashboardStatCard icon={<FaBookOpen className="fs-4" />} label="Active Courses" value={totalCourses || '0'} />
              <DashboardStatCard icon={<FaChartLine className="fs-4" />} label="Completion Rate" value={`${progressRate}%`} />
              <DashboardStatCard icon={<FaAward className="fs-4" />} label="Certificates Earned" value={completedCourses} />
            </div>

            <section className="row g-4 mb-5">
              <div className="col-lg-7">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-5">
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <div>
                        <h5 className="card-title mb-1">Your learning path</h5>
                        <p className="text-muted mb-0">Stay on track with your enrolled courses and next steps.</p>
                      </div>
                      <div className="d-flex align-items-center gap-2 text-primary">
                        <FaCheckCircle />
                        <span className="fw-semibold">On track</span>
                      </div>
                    </div>
                    <div className="row g-3">
                      <div className="col-6">
                        <div className="p-4 rounded-4 bg-primary bg-opacity-10 h-100">
                          <h6 className="mb-2">Weekly goal</h6>
                          <p className="h3 mb-0">4 hours</p>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-4 rounded-4 bg-secondary bg-opacity-10 h-100">
                          <h6 className="mb-2">Live sessions</h6>
                          <p className="h3 mb-0">2 scheduled</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="progress" style={{ height: '14px' }}>
                        <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${progressRate}%` }} aria-valuenow={progressRate} aria-valuemin="0" aria-valuemax="100" />
                      </div>
                      <div className="d-flex justify-content-between mt-2 small text-muted">
                        <span>Learning progress</span>
                        <span>{progressRate}% Complete</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="card shadow-sm border-0 h-100 bg-gradient-primary text-white overflow-hidden">
                  <div className="card-body p-5">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <FaBookOpen size={30} />
                      <div>
                        <h5 className="mb-1">Premium progress</h5>
                        <p className="small mb-0 text-white-75">Focus on the courses that drive your skill development.</p>
                      </div>
                    </div>
                    <div className="d-flex flex-column gap-3">
                      <div className="p-3 rounded-4 bg-white bg-opacity-10">
                        <p className="small text-white-75 mb-1">Upcoming milestone</p>
                        <div className="fw-semibold">Earn your next certificate</div>
                      </div>
                      <div className="p-3 rounded-4 bg-white bg-opacity-10">
                        <p className="small text-white-75 mb-1">Course recommendation</p>
                        <div className="fw-semibold">Advanced product management</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-5">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <h2 className="h4 fw-bold mb-1">Enrolled Courses</h2>
                  <p className="text-muted mb-0">Continue learning from your current curriculum.</p>
                </div>
                <Link to="/courses" className="btn btn-sm btn-outline-primary">Explore more</Link>
              </div>
              {courses.length === 0 ? (
                <div className="card empty-state-card text-center border-0 shadow-sm">
                  <div className="card-body">
                    <div className="empty-state-icon mb-3">🎓</div>
                    <h5>No active courses yet</h5>
                    <p className="text-muted mb-4">Enroll in a course to begin your learning journey and see your dashboard fill with progress insights.</p>
                    <Link to="/courses" className="btn btn-primary">Browse courses</Link>
                  </div>
                </div>
              ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                  {courses.slice(0, 3).map((course, index) => (
                    <div key={course.id || course._id || `${course.title}-${index}`} className="col">
                      <CourseCard course={course} showEnroll={false} />
                    </div>
                  ))}
                </div>
              )}
            </section>
            <section className="mb-5">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <h2 className="h4 fw-bold mb-1">Recent Activity</h2>
                  <p className="text-muted mb-0">Review your latest learning milestones and keep momentum going.</p>
                </div>
              </div>
              <div className="row g-3">
                {recentActivity.map((item, index) => (
                  <div key={`${item.title}-${index}`} className="col-md-4">
                    <div className="card border-0 shadow-sm p-4 h-100">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill">{item.date}</span>
                        <span className="text-muted small">{item.status}</span>
                      </div>
                      <h6 className="mb-2">{item.title}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
