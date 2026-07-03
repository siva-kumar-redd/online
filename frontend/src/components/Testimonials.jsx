import React from 'react';
import { FaStar, FaUsers, FaBook, FaBriefcase, FaAward } from 'react-icons/fa';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      title: 'Data Analyst',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'SivaEdutech transformed my career. The Data Science course gave me practical skills that I use every day in my job. The instructors are incredibly supportive.',
      course: 'Data Science Masterclass'
    },
    {
      id: 2,
      name: 'Priya Reddy',
      title: 'ML Engineer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'The Machine Learning program exceeded my expectations. Real-world projects and industry-relevant curriculum helped me land my dream job at a top tech company.',
      course: 'Machine Learning A-Z'
    },
    {
      id: 3,
      name: 'Arjun Kumar',
      title: 'Full Stack Developer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      rating: 5,
      text: 'From beginner to professional developer in just 6 months. The Full Stack course is comprehensive, well-structured, and the community support is amazing.',
      course: 'Full Stack Web Development'
    }
  ];

  const statistics = [
    { icon: <FaUsers />, value: '10,000+', label: 'Students' },
    { icon: <FaBook />, value: '120+', label: 'Courses' },
    { icon: <FaBriefcase />, value: '95%', label: 'Placement Support' },
    { icon: <FaAward />, value: '4.9/5', label: 'Average Rating' }
  ];

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        {/* Statistics Section */}
        <div className="statistics-section mb-5">
          <div className="row g-4">
            {statistics.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="stat-card text-center p-4">
                  <div className="stat-icon mb-3">{stat.icon}</div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="testimonials-heading mb-3">Trusted by Thousands of Learners</h2>
          <p className="testimonials-subheading text-muted mx-auto">
            See how SivaEdutech has helped students and professionals achieve their career goals.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="col-md-4">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h5 className="testimonial-name">{testimonial.name}</h5>
                    <p className="testimonial-title">{testimonial.title}</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <FaStar key={idx} className="star-filled" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-course-tag">
                  <span className="badge bg-gradient">✓ {testimonial.course}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
