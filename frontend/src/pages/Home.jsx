import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowRight, FaAward, FaChartLine, FaClock, FaLaptop, FaStar, FaUser, FaUserGraduate, FaBook, FaCheckCircle, FaCertificate, FaUsers, FaHeadset, FaInfinity } from 'react-icons/fa';
import CourseCard from '../components/CourseCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { getCourses, enrollCourse } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useToast } from '../contexts/ToastContext.jsx';
import '../components/Testimonials.css';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [courseError, setCourseError] = useState(null);

  const categories = ['All', 'Data Science', 'AI & Machine Learning', 'Python', 'Full Stack Development', 'UI/UX Design'];

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(Array.isArray(data) ? data : []);
      } catch (error) {
        setCourseError(error?.response?.data?.error || 'Unable to load featured courses.');
      } finally {
        setLoadingCourses(false);
      }
    }
    loadCourses();
  }, []);

  const offeredPrograms = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Build modern websites and full-stack apps.',
      icon: <FaLaptop className="me-2" />,
    },
    {
      id: 2,
      title: 'Data Science',
      description: 'Analyze data and deliver insights with Python.',
      icon: <FaChartLine className="me-2" />,
    },
    {
      id: 3,
      title: 'UX Design',
      description: 'Design intuitive user experiences and interfaces.',
      icon: <FaUserGraduate className="me-2" />,
    },
    {
      id: 4,
      title: 'Career Growth',
      description: 'Learn the skills to move into high-demand roles.',
      icon: <FaAward className="me-2" />,
    },
  ];

  // Use real DB courses, falling back to static data if DB is empty
  const allCourses = courses.length
    ? courses.map((course) => ({
        ...course,
        label: course.label || 'Featured',
        rating: course.rating || 4.5,
        reviews: course.reviews || '1.2k',
        students: course.students || '10k',
      }))
    : [
        {
          id: 'static-1',
          label: 'Bestseller',
          title: 'Data Science Masterclass',
          description: 'Build analytics skills with real datasets and Python tools.',
          instructor: 'Dr. John Doe',
          price: 999,
          rating: 4.8,
          reviews: '2.5k',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=60',
          level: 'All Levels',
          category: 'Data Science',
          duration: '40 hours',
          students: '15k',
        },
        {
          id: 'static-2',
          label: 'Popular',
          title: 'Full Stack Web Development',
          description: 'Create modern web apps with React, Node.js, and databases.',
          instructor: 'Jane Smith',
          price: 899,
          rating: 4.7,
          reviews: '1.2k',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=60',
          level: 'Intermediate',
          category: 'Full Stack Development',
          duration: '60 hours',
          students: '12k',
        },
        {
          id: 'static-3',
          label: 'New',
          title: 'Machine Learning A-Z',
          description: 'From fundamentals to deployment, learn with project-based training.',
          instructor: 'Alex Johnson',
          price: 1199,
          rating: 4.9,
          reviews: '1.3k',
          image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=60',
          level: 'Advanced',
          category: 'AI & Machine Learning',
          duration: '50 hours',
          students: '8k',
        },
        {
          id: 'static-4',
          label: 'Trending',
          title: 'UI/UX Design with Figma',
          description: 'Master product design, prototyping, and user testing workflows.',
          instructor: 'Emily Davis',
          price: 699,
          rating: 4.6,
          reviews: '980',
          image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=60',
          level: 'Beginner',
          category: 'UI/UX Design',
          duration: '35 hours',
          students: '6k',
        },
      ];

  const whyChooseFeatures = [
    {
      icon: <FaCertificate />,
      title: 'Industry-Recognized Certificates',
      description: 'Earn certificates that employers value and boost your resume.'
    },
    {
      icon: <FaUsers />,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with real-world experience.'
    },
    {
      icon: <FaInfinity />,
      title: 'Lifetime Access',
      description: 'Access your courses anytime, anywhere, forever.'
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Support',
      description: 'Get help whenever you need it from our dedicated support team.'
    },
  ];

  const filteredCourses = selectedCategory === 'All'
    ? allCourses
    : allCourses.filter(course => course.category === selectedCategory);

  async function handleEnroll(course) {
    // Static fallback courses (no DB id) → send to courses page
    if (!course.id || String(course.id).startsWith('static-')) {
      navigate('/courses');
      return;
    }

    if (!user?.id) {
      showToast('Please log in to enroll in a course.', 'warning');
      navigate('/login');
      return;
    }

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
    }
  }

  return (
    <main>
      <section className="hero-section position-relative overflow-hidden">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="container hero-content">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <div className="hero-badge mb-4">
                <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill px-4 py-2">
                  🎓 #1 Online Learning Platform
                </span>
              </div>
              <h1 className="hero-title mb-4">
                Unlock Your Potential with <span className="text-gradient">Expert-Led Courses</span>
              </h1>
              <p className="hero-text lead mb-5">
                Join 10,000+ learners mastering in-demand skills. Learn from industry experts, get certified, and accelerate your career with our comprehensive courses.
              </p>
              <div className="hero-actions d-flex flex-column flex-sm-row gap-3 mb-5">
                <Link to="/courses" className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2">
                  Explore Courses <FaArrowRight />
                </Link>
                <Link to="/register" className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-center gap-2">
                  Start Free Trial <FaArrowRight />
                </Link>
              </div>
              <div className="hero-features d-flex flex-column flex-md-row gap-4">
                <div className="feature-item d-flex align-items-center gap-3">
                  <div className="feature-icon">
                    <FaUserGraduate />
                  </div>
                  <div>
                    <div className="feature-value">10K+</div>
                    <div className="feature-label">Students</div>
                  </div>
                </div>
                <div className="feature-item d-flex align-items-center gap-3">
                  <div className="feature-icon">
                    <FaBook />
                  </div>
                  <div>
                    <div className="feature-value">120+</div>
                    <div className="feature-label">Courses</div>
                  </div>
                </div>
                <div className="feature-item d-flex align-items-center gap-3">
                  <div className="feature-icon">
                    <FaAward />
                  </div>
                  <div>
                    <div className="feature-value">4.9</div>
                    <div className="feature-label">Rating</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image-wrapper position-relative">
                <div className="hero-main-image rounded-4 overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Students learning together" className="img-fluid w-100" />
                </div>
                <div className="hero-floating-card hero-card-1">
                  <div className="d-flex align-items-center gap-3">
                    <div className="floating-avatar">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80" alt="Student" />
                    </div>
                    <div>
                      <div className="floating-name">Sarah Johnson</div>
                      <div className="floating-role">Data Analyst at Google</div>
                    </div>
                  </div>
                </div>
                <div className="hero-floating-card hero-card-2">
                  <div className="floating-stat">
                    <div className="stat-number">95%</div>
                    <div className="stat-text">Job Placement</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="program-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill py-2 px-3 mb-3">Learning Paths</span>
            <h2 className="fw-bold">Choose the path that matches your career goals.</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '680px' }}>From web development to UX design, SivaEdutech makes it easy to start strong and stay motivated with practical training.</p>
          </div>
          <div className="row g-4">
            {offeredPrograms.map((program) => (
              <div key={program.id} className="col-sm-6 col-xl-3">
                <div className="program-card p-4 h-100 shadow-sm">
                  <div className="program-icon mb-3">{program.icon}</div>
                  <h5 className="fw-bold">{program.title}</h5>
                  <p className="text-muted mb-0">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="marketplace-section">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-5">
            <div>
              <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill mb-3">Featured Courses</span>
              <h2 className="fw-bold">Top-rated courses designed to accelerate your career.</h2>
              <p className="text-muted mb-0">Join thousands of learners who are advancing their skills with project-led classes, certifications, and expert mentorship.</p>
            </div>
            <Link to="/courses" className="btn btn-gradient btn-lg">View All Courses</Link>
          </div>

          {/* Category Filter Chips */}
          <div className="category-filters mb-5">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loadingCourses ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading courses...</span>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {filteredCourses.slice(0, 4).map((course) => (
                <div key={course.id} className="col-12 col-md-6 col-xl-3">
                  <CourseCard course={course} onEnroll={handleEnroll} showEnroll={true} />
                </div>
              ))}
              {filteredCourses.length === 0 && (
                <div className="col-12 text-center py-4 text-muted">
                  No courses in this category yet. <Link to="/courses">Browse all courses →</Link>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose SivaEdutech Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill py-2 px-3 mb-3">Why Choose Us</span>
            <h2 className="fw-bold">Why Choose SivaEdutech?</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '700px' }}>We're committed to providing the best learning experience with features designed to help you succeed.</p>
          </div>
          <div className="row g-4">
            {whyChooseFeatures.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="why-choose-card p-4 h-100">
                  <div className="why-choose-icon mb-3">{feature.icon}</div>
                  <h5 className="fw-bold mb-2">{feature.title}</h5>
                  <p className="text-muted mb-0">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2 className="cta-title mb-3">Ready to Start Your Learning Journey?</h2>
            <p className="cta-text mb-4">
              Join thousands of learners who are already advancing their careers with our expert-led courses.
              Start learning today and transform your future.
            </p>
            <div className="cta-buttons d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link to="/courses" className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2">
                Browse Courses <FaArrowRight />
              </Link>
              <Link to="/register" className="btn btn-outline-light btn-lg d-flex align-items-center justify-content-center gap-2">
                Register Free <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
