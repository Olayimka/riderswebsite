import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { showAlert } = useAdmin();

  const [email, setEmail] = useState('admin@riders.logistics');
  const [token, setToken] = useState('••••••••');
  const [isInitializing, setIsInitializing] = useState(false);

  const handleInitializeSession = (e) => {
    if (e) e.preventDefault();
    if (!email || !token) {
      showAlert('Authentication Error', 'Terminal ID and Access Token are required.');
      return;
    }

    setIsInitializing(true);
    setTimeout(() => {
      setIsInitializing(false);
      navigate('/admin/dashboard');
    }, 800);
  };

  const handleResetLink = () => {
    showAlert(
      'Reset Access Token',
      'A secure access token reset link has been dispatched to admin@riders.logistics.'
    );
  };

  return (
    <div className="login-page-shell">
      {/* HEADER */}
      <header className="login-header">
        <div className="login-header-inner">
          <div className="admin-brand-row">
            <span className="admin-logo-grid-icon">
              <MciIcon name="view-grid" size={20} color="#F07D3B" />
            </span>
            <span className="admin-logo-text">RIDERS</span>
          </div>

          <button
            type="button"
            className="login-back-btn"
            onClick={() => navigate('/admin/dashboard')}
          >
            <IoArrowBack size={16} color="#8C531B" style={{ marginRight: 4 }} />
            <span>Go Back to Main Page</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="login-scroll-content">
        <div className="login-hero-section">
          <h1 className="login-hero-title">
            Secure
            <br />
            Node Entry
          </h1>
          <p className="login-hero-sub">
            Access the central Riders logistics command and terminal management interface.
          </p>
        </div>

        {/* LOGIN FORM CARD */}
        <form className="login-card" onSubmit={handleInitializeSession}>
          <div className="login-form-group">
            <label className="login-field-label" htmlFor="terminal-email">
              TERMINAL ID / EMAIL
            </label>
            <div className="login-input-box">
              <input
                id="terminal-email"
                type="email"
                className="login-text-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoCapitalize="none"
              />
            </div>
          </div>

          <div className="login-form-group">
            <div className="login-token-header-row">
              <label className="login-field-label" htmlFor="access-token" style={{ marginBottom: 0 }}>
                ACCESS TOKEN
              </label>
              <button type="button" className="login-reset-link-btn" onClick={handleResetLink}>
                RESET LINK
              </button>
            </div>
            <div className="login-input-box">
              <input
                id="access-token"
                type="password"
                className="login-text-input"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="login-init-btn" disabled={isInitializing}>
            {isInitializing ? (
              <span className="rn-spinner" />
            ) : (
              <span className="login-init-btn-content">
                <span>INITIALIZE SESSION</span>
                <IoArrowForward size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
              </span>
            )}
          </button>
        </form>
      </main>

      {/* FOOTER */}
      <footer className="login-footer">
        <div className="login-footer-inner">
          <span className="login-footer-copyright">© 2024 RIDERS</span>

          <div className="login-footer-links-row">
            <button type="button" className="login-footer-link">
              PRIVACY POLICY
            </button>
            <span className="login-footer-dot">•</span>
            <button type="button" className="login-footer-link">
              TERMS OF SERVICE
            </button>
            <span className="login-footer-dot">•</span>
            <button type="button" className="login-footer-link">
              HELP CENTER
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
