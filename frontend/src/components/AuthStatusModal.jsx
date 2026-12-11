import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function AuthStatusModal() {
  const { authPopup, closeAuthPopup } = useStore();
  const navigate = useNavigate();

  if (!authPopup) return null;

  const isLogout = authPopup.type === 'logout';
  const isRegister = authPopup.type === 'register';

  const title = isLogout
    ? 'Signed Out Successfully'
    : isRegister
      ? 'Account Created!'
      : 'Signed In Successfully!';

  const message = isLogout
    ? 'You have been logged out of your NOVA STORE account.'
    : isRegister
      ? `Welcome to NOVA STORE, ${authPopup.name}! Your account has been created and you are now signed in.`
      : `Welcome back, ${authPopup.name}! You are now signed in.`;

  const handlePrimary = () => {
    closeAuthPopup();
    if (isLogout) {
      navigate('/');
    } else {
      navigate('/shop');
    }
  };

  const handleSignInAgain = () => {
    closeAuthPopup();
    navigate('/login');
  };

  return (
    <div className="nova-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-status-title">
      <div className="nova-modal-card">
        <div className={isLogout ? 'nova-logout-badge' : 'nova-success-badge'}>
          {isLogout ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>

        <h4 id="auth-status-title" className="nova-modal-title">
          {title}
        </h4>
        <p className="nova-modal-copy nova-wrap-text">{message}</p>

        {isLogout ? (
          <div className="d-flex flex-column flex-sm-row gap-2">
            <button type="button" onClick={handleSignInAgain} className="btn nova-btn-secondary flex-fill py-2">
              Sign In Again
            </button>
            <button type="button" onClick={handlePrimary} className="btn nova-btn-primary flex-fill py-2">
              OK, Continue
            </button>
          </div>
        ) : (
          <div className="d-flex flex-column flex-sm-row gap-2">
            <button type="button" onClick={closeAuthPopup} className="btn nova-btn-secondary flex-fill py-2">
              Close
            </button>
            <button type="button" onClick={handlePrimary} className="btn nova-btn-primary flex-fill py-2">
              Browse Shop &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
