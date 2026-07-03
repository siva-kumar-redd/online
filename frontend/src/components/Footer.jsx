import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaYoutube, FaInstagram, FaArrowUp, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-5">
          {/* Column 1: Logo & Description */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-brand mb-4">
              <h4 className="footer-logo">SivaEdutech</h4>
              <p className="footer-description">
                Empowering learners with industry-ready skills through practical online education.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/my-courses">My Courses</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          {/* Column 3: Popular Categories */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Popular Categories</h5>
            <ul className="footer-links list-unstyled">
              <li><Link to="/courses?category=data-science">Data Science</Link></li>
              <li><Link to="/courses?category=machine-learning">Machine Learning</Link></li>
              <li><Link to="/courses?category=full-stack">Full Stack Development</Link></li>
              <li><Link to="/courses?category=ui-ux">UI/UX Design</Link></li>
              <li><Link to="/courses?category=python">Python Programming</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Contact Information</h5>
            <ul className="footer-contact list-unstyled mb-4">
              <li className="d-flex align-items-start gap-2 mb-3">
                <FaMapMarkerAlt className="footer-icon mt-1" />
                <span>Hyderabad, India</span>
              </li>
              <li className="d-flex align-items-center gap-2 mb-3">
                <FaEnvelope className="footer-icon" />
                <a href="mailto:support@sivaedutech.com">support@sivaedutech.com</a>
              </li>
              <li className="d-flex align-items-center gap-2 mb-3">
                <FaPhone className="footer-icon" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="social-icons">
              <a href="#" aria-label="LinkedIn" className="social-icon">
                <FaLinkedin />
              </a>
              <a href="#" aria-label="GitHub" className="social-icon">
                <FaGithub />
              </a>
              <a href="#" aria-label="YouTube" className="social-icon">
                <FaYoutube />
              </a>
              <a href="#" aria-label="Instagram" className="social-icon">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="newsletter-section mt-5 pt-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="newsletter-content text-center">
                <h5 className="newsletter-title">Subscribe to Our Newsletter</h5>
                <p className="newsletter-text">Get the latest course updates, learning tips, and exclusive offers.</p>
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <div className="input-group">
                    <input
                      type="email"
                      className="form-control newsletter-input"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-gradient newsletter-btn">
                      {subscribed ? 'Subscribed!' : 'Subscribe'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mt-5 pt-4">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              <p className="footer-copyright mb-0">
                © 2026 SivaEdutech. All Rights Reserved.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="footer-legal-links">
                <a href="#" className="footer-legal-link">Privacy Policy</a>
                <span className="mx-2">|</span>
                <a href="#" className="footer-legal-link">Terms & Conditions</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button className={`back-to-top ${showBackToTop ? 'visible' : ''}`} onClick={scrollToTop} aria-label="Back to Top">
        <FaArrowUp />
      </button>
    </footer>
  );
}

export default Footer;
