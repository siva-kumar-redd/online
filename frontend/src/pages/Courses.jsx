import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SkeletonLoader from '../components/SkeletonLoader.jsx';
import AlertMessage from '../components/AlertMessage.jsx';
import { getCourses, enrollCourse } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';

const CATEGORY_OPTIONS = ['All Categories', 'Data Science', 'AI & Machine Learning', 'Python', 'Full Stack Development', 'UI/UX Design'];
const LEVEL_OPTIONS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];
const SORT_OPTIONS = [
  { value: 'default', label: 'Sort By' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];
const PAGE_SIZE = 6;

function Courses() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [courses, setCourses] = useState([]);
  // Initialize search from URL ?search= param (set by Navbar search)
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const [category, setCategory] = useState('All Categories');
  const [level, setLevel] = useState('All Levels');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrollingId, setEnrollingId] = useState(null);

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data || []);
      } catch (err) {
        setError(
          err?.response?.data?.message || err?.response?.data?.error || 'Unable to load courses. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  // Sync URL search param changes (e.g. from Navbar)
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    if (urlSearch) {
      setSearch(urlSearch);
    }
  }, [searchParams]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [search, category, level, sortBy]);

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    const term = search.trim().toLowerCase();
    if (term) {
      result = result.filter((course) =>
        [course.title, course.description, course.instructor, course.category]
          .filter(Boolean)
          .some((text) => text.toLowerCase().includes(term))
      );
    }

    if (category !== 'All Categories') {
      result = result.filter((course) => course.category === category);
    }

    if (level !== 'All Levels') {
      result = result.filter((course) => course.level === level);
    }

    if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'price_asc') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return result;
  }, [courses, search, category, level, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const paginatedCourses = filteredCourses.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function handleEnroll(course) {
    if (!user?.id) {
      showToast('Please log in to enroll in a course.', 'warning');
      return;
    }

    setEnrollingId(course.id);
    try {
      await enrollCourse(course.id, user.id);
      showToast(`🎉 Enrolled in "${course.title}" successfully!`, 'success');
    } catch (err) {
      const msg = err?.response?.data?.error || '';
      if (msg === 'Already enrolled') {
        showToast(`You're already enrolled in "${course.title}".`, 'info');
      } else {
        showToast(msg || 'Enrollment failed. Please try again.', 'danger');
      }
    } finally {
      setEnrollingId(null);
    }
  }

  return (
    <main className="py-5">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
          <div>
            <h2 className="fw-bold">Courses</h2>
            <p className="text-muted">Browse available online courses and enroll in the subjects that interest you.</p>
          </div>
          <div className="search-bar w-100 w-md-auto">
            <input
              type="search"
              className="form-control form-control-lg shadow-sm"
              placeholder="Search courses, instructors, topics..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <select className="form-select" value={category} onChange={(event) => setCategory(event.target.value)}>
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-4">
            <select className="form-select" value={level} onChange={(event) => setLevel(event.target.value)}>
              {LEVEL_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-4">
            <select className="form-select" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        {loading && <SkeletonLoader count={6} />}
        {error && <AlertMessage variant="danger" message={error} />}

        {!loading && !error && filteredCourses.length === 0 && (
          <div className="alert alert-secondary">No courses match your filters. Try a different search or category.</div>
        )}

        {!loading && filteredCourses.length > 0 && (
          <>
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
              {paginatedCourses.map((course, index) => (
                <div key={course.id || `${course.title}-${index}`} className="col">
                  <CourseCard
                    course={course}
                    onEnroll={handleEnroll}
                    showEnroll={enrollingId !== course.id}
                  />
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4">
              <div className="text-muted">Showing {paginatedCourses.length} of {filteredCourses.length} courses</div>
              <div className="btn-group" role="group">
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                >
                  Prev
                </button>
                <button className="btn btn-outline-secondary disabled" type="button">
                  Page {page} of {pageCount}
                </button>
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  disabled={page === pageCount}
                  onClick={() => setPage((prev) => Math.min(prev + 1, pageCount))}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Courses;
