import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AlertMessage from '../components/AlertMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    try {
      await login({ email, password });
      setSuccess('Login successful. Redirecting to Dashboard...');
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Login request failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-background">
        <div className="login-gradient"></div>
        <div className="login-pattern"></div>
      </div>
      <div className="container">
        <div className="row align-items-center justify-content-center min-vh-100">
          <div className="col-lg-10 col-xl-9">
            <div className="login-card">
              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="login-visual">
                    <div className="visual-content">
                      <div className="visual-badge">
                        <span className="badge bg-primary bg-opacity-15 text-primary rounded-pill px-4 py-2">
                          Welcome Back
                        </span>
                      </div>
                      <h2 className="visual-title">Continue Your Learning Journey</h2>
                      <p className="visual-text">
                        Access your courses, track your progress, and achieve your career goals with SivaEdutech.
                      </p>
                      <div className="visual-features">
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>10,000+ Courses</span>
                        </div>
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>Expert Instructors</span>
                        </div>
                        <div className="visual-feature">
                          <div className="feature-check">✓</div>
                          <span>Certificates</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="login-form-wrapper">
                    <div className="login-header mb-4">
                      <h3 className="login-title">Sign In</h3>
                      <p className="login-subtitle">Enter your credentials to access your account</p>
                    </div>
                    {loading && <LoadingSpinner text="Authenticating..." />}
                    {error && <AlertMessage variant="danger" message={error} />}
                    {success && <AlertMessage variant="success" message={success} />}
                    <form onSubmit={handleSubmit}>
                      <div className="mb-4">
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
                      <div className="mb-4">
                        <label htmlFor="password" className="form-label">Password</label>
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </span>
                          <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            className="form-control bg-transparent border-start-0 border-end-0"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                          />
                          <button
                            type="button"
                            className="input-group-text bg-transparent border-start-0 btn-toggle-password"
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? (
                              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                              </svg>
                            ) : (
                              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="mb-4 d-flex justify-content-between align-items-center">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" id="remember" />
                          <label className="form-check-label" htmlFor="remember">
                            Remember me
                          </label>
                        </div>
                      </div>
                      <button type="submit" className="btn btn-primary btn-lg w-100" disabled={loading}>
                        Sign In
                      </button>
                    </form>
                    <div className="login-divider my-4">
                      <span>or continue with</span>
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
                    <div className="login-footer mt-4 text-center">
                      Don't have an account? <Link to="/register" className="signup-link">Sign up</Link>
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

export default Login;
