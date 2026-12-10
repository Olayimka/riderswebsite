import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowForward, IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';
import { authService } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, authLoading, loginAdmin, showAlert } = useAdmin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  const handleAdminLogin = async (e) => {
    if (e) e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showAlert('Missing Credentials', 'Admin email and password are required.');
      return;
    }

    setIsInitializing(true);
    try {
      await loginAdmin({ email, password });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      showAlert('Access Denied', err?.message || 'Invalid admin credentials.');
    } finally {
      setIsInitializing(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email.trim()) {
      showAlert('Email Required', 'Enter your administrator email address first to request a password reset.');
      return;
    }
    try {
      await authService.forgotPassword({ email: email.trim().toLowerCase() });
      showAlert(
        'Reset Instructions Sent',
        `If an account exists for ${email.trim().toLowerCase()}, password reset instructions have been sent.`
      );
    } catch (err) {
      showAlert('Reset Error', err?.message || 'Unable to process password reset request.');
    }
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
            <span className="admin-logo-text">RIDERS ADMIN</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="login-scroll-content">
        <div className="login-hero-section">
          <h1 className="login-hero-title">
            Admin
            <br />
            Sign In
          </h1>
          <p className="login-hero-sub">
            Sign in with your administrator credentials to manage fleet operations, pricing, verification, and support.
          </p>
        </div>

        {/* LOGIN FORM CARD */}
        <form className="login-card" onSubmit={handleAdminLogin}>
          <div className="login-form-group">
            <label className="login-field-label" htmlFor="admin-email">
              ADMIN EMAIL
            </label>
            <div className="login-input-box">
              <input
                id="admin-email"
                type="email"
                className="login-text-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                autoComplete="email"
                autoCapitalize="none"
              />
            </div>
          </div>

          <div className="login-form-group">
            <div className="login-token-header-row">
              <label className="login-field-label" htmlFor="admin-password" style={{ marginBottom: 0 }}>
                PASSWORD
              </label>
              <button type="button" className="login-reset-link-btn" onClick={handleResetPassword}>
                FORGOT PASSWORD?
              </button>
            </div>
            <div className="login-input-box" style={{ display: 'flex', alignItems: 'center' }}>
              <input
                id="admin-password"
                type={passwordVisible ? 'text' : 'password'}
                className="login-text-input"
                style={{ flex: 1 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setPasswordVisible((v) => !v)}
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                style={{ padding: '4px 6px', color: '#6E6663', display: 'inline-flex' }}
              >
                {passwordVisible ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-init-btn" disabled={isInitializing}>
            {isInitializing ? (
              <span className="rn-spinner" />
            ) : (
              <span className="login-init-btn-content">
                <span>SIGN IN</span>
                <IoArrowForward size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
              </span>
            )}
          </button>

          <div style={{ marginTop: 18, textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => navigate('/admin/register')}
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#8C531B',
                textDecoration: 'underline',
              }}
            >
              Create New Admin Account
            </button>
          </div>
        </form>

        <div className="login-legal-footer" aria-label="Legal and Compliance Pages">
          <button
            type="button"
            className="login-legal-link"
            onClick={() => navigate('/privacy-policy')}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            className="login-legal-link"
            onClick={() => navigate('/terms-of-service')}
          >
            Terms of Service
          </button>
          <button
            type="button"
            className="login-legal-link"
            onClick={() => navigate('/cookie-policy')}
          >
            Cookie Policy
          </button>
          <button
            type="button"
            className="login-legal-link"
            onClick={() => navigate('/data-safety')}
          >
            Data Safety
          </button>
        </div>
      </main>
    </div>
  );
}
