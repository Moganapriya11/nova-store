import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useStore } from '../context/StoreContext';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { user, loginUser, logoutUser } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectNotice = location.state?.message || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? { name, email, password } : { email, password };
      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      loginUser(data.token, data.user, isRegister ? 'register' : 'login');
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSwitchToRegister = () => {
    logoutUser(false);
    setIsRegister(true);
    setError('');
  };

  const getInitials = (fullName) => {
    if (!fullName) return 'NS';
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  };

  return (
    <div className="container my-4 my-md-5 nova-login-shell">
      <div className="nova-panel overflow-hidden">
        <div className="row g-0">
          {/* Left Visual Panel */}
          <div className="col-md-5 nova-login-aside">
            <div>
              <div className="nova-brand-link mb-3">
                <span className="nova-brand-mark-sm">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </span>
                <span className="fw-bold text-primary small">NOVA STORE</span>
              </div>

              <h2 className="nova-login-heading nova-wrap-text">
                {user
                  ? `Welcome, ${user.name.split(' ')[0]}!`
                  : isRegister
                    ? 'Join NOVA STORE'
                    : 'Welcome Back!'}
              </h2>
              <p className="nova-login-copy">
                {user
                  ? 'Your account is active and protected with JWT authentication. Manage your orders, cart, or switch accounts anytime.'
                  : isRegister
                    ? 'Create your account in seconds to save your cart, apply exclusive coupons, and complete checkout.'
                    : 'Sign in to your account to continue shopping, manage your cart, and track orders.'}
              </p>
            </div>

            <div className="text-center pt-2">
              <img
                src="/login-hero.webp"
                alt="NOVA STORE shopping and tech essentials"
                className="nova-login-hero-img"
              />
            </div>
          </div>

          {/* Right Panel: Signed-In Profile OR Sign In / Register Form */}
          <div className="col-md-7 nova-login-form-panel">
            {user ? (
              <div>
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="nova-avatar-circle">
                    {getInitials(user.name)}
                  </div>
                  <div className="min-w-0">
                    <span className="badge bg-success-subtle text-success rounded-pill mb-1">
                      Signed In &bull; JWT Active
                    </span>
                    <h4 className="nova-login-form-title nova-wrap-text">{user.name}</h4>
                    <div className="text-muted small nova-wrap-text">{user.email}</div>
                  </div>
                </div>

                <div className="nova-account-box">
                  <div className="small fw-semibold text-dark mb-1">Account Ready</div>
                  <div className="small text-muted">
                    You can add products to your cart, apply coupon <strong>NOVA5000</strong>, and place orders.
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <Link to="/shop" className="btn nova-btn-primary py-2">
                    Continue Shopping &rarr;
                  </Link>
                  <div className="row g-2">
                    <div className="col-6">
                      <Link to="/cart" className="btn btn-outline-primary w-100 py-2 small fw-semibold">
                        View Cart
                      </Link>
                    </div>
                    <div className="col-6">
                      <Link to="/orders" className="btn btn-outline-primary w-100 py-2 small fw-semibold">
                        My Orders
                      </Link>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSwitchToRegister}
                    className="btn btn-outline-secondary w-100 py-2 small fw-semibold"
                  >
                    Register New Account
                  </button>
                  <button
                    type="button"
                    onClick={() => logoutUser(true)}
                    className="btn btn-link btn-sm text-danger text-decoration-none mt-1"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 mb-2 fw-semibold">
                    {isRegister ? 'New Customer' : 'Customer Sign In'}
                  </span>
                  <h4 className="nova-login-form-title">
                    {isRegister ? 'Create your account' : 'Sign in to your account'}
                  </h4>
                  <p className="text-muted small mb-0">
                    {isRegister
                      ? 'Fill in your details below to get started.'
                      : 'Enter your registered email and password to continue.'}
                  </p>
                </div>

                {redirectNotice && !error && (
                  <div className="alert alert-info py-2 small">{redirectNotice}</div>
                )}

                {error && <div className="alert alert-danger py-2 small">{error}</div>}

                <form onSubmit={handleSubmit}>
                  {isRegister && (
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Full Name</label>
                      <div className="input-group">
                        <span className="input-group-text nova-input-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <input
                          type="text"
                          className="form-control nova-auth-input"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text nova-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </span>
                      <input
                        type="email"
                        className="form-control nova-auth-input"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-semibold">Password</label>
                    <div className="input-group">
                      <span className="input-group-text nova-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="11" width="18" height="11" rx="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control nova-auth-input"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="btn nova-password-toggle"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                            <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn nova-btn-primary w-100 py-2"
                  >
                    {submitting
                      ? 'Please wait...'
                      : isRegister
                        ? 'Create Account'
                        : 'Sign In'}
                  </button>
                </form>

                <div className="text-center mt-4 pt-3 border-top small text-muted">
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 fw-semibold text-decoration-none"
                    onClick={() => {
                      setIsRegister((prev) => !prev);
                      setError('');
                    }}
                  >
                    {isRegister ? 'Sign In' : 'Register Now'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
