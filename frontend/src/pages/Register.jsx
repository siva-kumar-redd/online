import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AlertMessage from '../components/AlertMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      setLoading(false);
      return;
    }

    try {
      const result = await register({ username, email, password });
      setSuccess(result?.message || 'Registration successful! Redirecting to login...');
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => navigate('/login'), 1400);
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Unable to register. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register-page">
      <div className="register-background">
        <div className="register-gradient"></div>
        <div className="register-pattern"></div>
      </div>
      <div className="container">
        <div className="row align-items-center justify-content-center min-vh-100">
          <div className="col-lg-10 col-xl-9">
            <div className="register-card">
              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="register-visual">
                    <div className="visual-content">
                      <div className="visual-badge">
                        <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill px-4 py-2">
                          Join SivaEdutech
                        </span>
                      </div>
                      <h2 className="visual-title">Start Your Learning Journey Today</h2>
                      <p className="visual-text">
                        Create your account and join 10,000+ learners mastering in-demand skills with expert-led courses.
                      </p>
                      <div className="visual-features">
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>120+ Premium Courses</span>
                        </div>
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>Certificate Programs</span>
                        </div>
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>Job Placement Support</span>
                        </div>
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>24/7 Learning Access</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="register-form-wrapper">
                    <div className="register-header mb-4">
                      <h3 className="register-title">Create Account</h3>
                      <p className="register-subtitle">Join thousands of learners advancing their careers</p>
                    </div>
                    {loading && <LoadingSpinner text="Creating your account..." />}
                    {success && <AlertMessage variant="success" message={success} />}
                    {error && <AlertMessage variant="danger" message={error} />}
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </span>
                          <input
                            id="username"
                            type="text"
                            className="form-control bg-transparent border-start-0"
                            placeholder="Choose a username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                            </svg>
                          </span>
                          <input
                            id="email"
                            type="email"
                            className="form-control bg-transparent border-start-0"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </span>
                          <input
                            id="password"
                            type="password"
                            className="form-control bg-transparent border-start-0"
                            placeholder="Create a password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                          />
                        </div>
                        <div className="password-hint mt-1">
                          <small className="text-muted">Must be at least 8 characters</small>
                        </div>
                      </div>
                      <div className="mb-4">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </span>
                          <input
                            id="confirmPassword"
                            type="password"
                            className="form-control bg-transparent border-start-0"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-4">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" id="terms" required />
                          <label className="form-check-label" htmlFor="terms">
                            I agree to the <Link to="/terms" className="terms-link">Terms of Service</Link> and <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                          </label>
                        </div>
                      </div>
                      <button type="submit" className="btn btn-primary btn-lg w-100" disabled={loading}>
                        Create Account
                      </button>
                    </form>
                    <div className="register-divider my-4">
                      <span>or sign up with</span>
                    </div>
                    <div className="social-login">
                      <button className="btn btn-outline-light social-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Google
                      </button>
                    </div>
                    <div className="register-footer mt-4 text-center">
                      Already have an account? <Link to="/login" className="signin-link">Sign in</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;
