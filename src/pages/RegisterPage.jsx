import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack, IoArrowForward, IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { isAuthenticated, authLoading, registerAdmin, showAlert } = useAdmin();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [adminSecretKey, setAdminSecretKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  const handleRegisterAdmin = async (e) => {
    if (e) e.preventDefault();

    if (!username.trim() || !email.trim() || !password.trim() || !adminSecretKey.trim()) {
      showAlert('Missing Fields', 'Name, email, password, and Admin Access Key are required.');
      return;
    }

    if (!email.includes('@')) {
      showAlert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      showAlert('Weak Password', 'Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      showAlert('Password Mismatch', 'Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await registerAdmin({
        username,
        email,
        phone,
        password,
        adminSecretKey,
      });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      showAlert('Registration Failed', err?.message || 'Could not create admin account.');
    } finally {
      setIsSubmitting(false);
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

          <button
            type="button"
            className="login-back-btn"
            onClick={() => navigate('/admin/login')}
          >
            <IoArrowBack size={16} color="#8C531B" style={{ marginRight: 4 }} />
            <span>Back to Login</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="login-scroll-content">
        <div className="login-hero-section">
          <h1 className="login-hero-title">
            Create Admin
            <br />
            Account
          </h1>
          <p className="login-hero-sub">
            Register a new administrator account using your organization&apos;s Admin Access Key.
          </p>
        </div>

        {/* REGISTER FORM CARD */}
        <form className="login-card" onSubmit={handleRegisterAdmin}>
          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-username">
              FULL NAME
            </label>
            <div className="login-input-box">
              <input
                id="reg-username"
                type="text"
                className="login-text-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter full name"
              />
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-email">
              ADMIN EMAIL
            </label>
            <div className="login-input-box">
              <input
                id="reg-email"
                type="email"
                className="login-text-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                autoCapitalize="none"
              />
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-phone">
              PHONE NUMBER (OPTIONAL)
            </label>
            <div className="login-input-box">
              <input
                id="reg-phone"
                type="tel"
                className="login-text-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-password">
              PASSWORD
            </label>
            <div className="login-input-box" style={{ display: 'flex', alignItems: 'center' }}>
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                className="login-text-input"
                style={{ flex: 1 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{ padding: '4px 6px', color: '#6E6663', display: 'inline-flex' }}
              >
                {showPassword ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
              </button>
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-confirm-password">
              CONFIRM PASSWORD
            </label>
            <div className="login-input-box">
              <input
                id="reg-confirm-password"
                type={showPassword ? 'text' : 'password'}
                className="login-text-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
              />
            </div>
          </div>

          <div className="login-form-group">
            <label className="login-field-label" htmlFor="reg-secret-key">
              ADMIN ACCESS KEY
            </label>
            <div className="login-input-box">
              <input
                id="reg-secret-key"
                type="password"
                className="login-text-input"
                value={adminSecretKey}
                onChange={(e) => setAdminSecretKey(e.target.value)}
                placeholder="Enter admin secret key"
              />
            </div>
          </div>

          <button type="submit" className="login-init-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="rn-spinner" />
            ) : (
              <span className="login-init-btn-content">
                <span>CREATE ADMIN ACCOUNT</span>
                <IoArrowForward size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
              </span>
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
