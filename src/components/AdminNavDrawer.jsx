import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoMenuOutline,
  IoCloseOutline,
  IoGridOutline,
  IoPricetagOutline,
  IoPeopleOutline,
  IoShieldCheckmarkOutline,
  IoHeadsetOutline,
  IoLogOutOutline,
} from 'react-icons/io5';
import { FiEdit3 } from 'react-icons/fi';
import { MciIcon } from './Icons';
import { useAdmin } from '../context/AdminContext';
import driverAvatar from '../assets/driver_avatar.svg';

const NAV_ITEMS = [
  { key: 'Dashboard', label: 'Dashboard', path: '/admin/dashboard', icon: IoGridOutline },
  { key: 'Pricing & Rates', label: 'Pricing & Rates', path: '/admin/pricing', icon: IoPricetagOutline },
  { key: 'Users', label: 'Users', path: '/admin/users', icon: IoPeopleOutline },
  {
    key: 'Verification',
    label: 'Verification',
    path: '/admin/verification',
    icon: IoShieldCheckmarkOutline,
  },
  { key: 'Support', label: 'Support', path: '/admin/support', icon: IoHeadsetOutline },
];

export default function AdminNavDrawer({
  activeRoute = 'Dashboard',
  adminName,
  adminRole,
  onEditProfilePress,
}) {
  const navigate = useNavigate();
  const { adminProfile, isAuthenticated, authLoading, logoutAdmin, openEditAdminModal } = useAdmin();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Enforce Admin Role Guard across all admin screens
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  const displayName = adminName || adminProfile.name;
  const displayRole = adminRole || adminProfile.email || adminProfile.role;
  const handleEditProfile = onEditProfilePress || openEditAdminModal;

  const handleNav = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setDrawerOpen(false);
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <>
      <header className="admin-navbar">
        <div className="admin-navbar-inner">
          {/* BRAND LOGO */}
          <div className="admin-navbar-left">
            <button
              type="button"
              className="admin-brand-btn"
              onClick={() => navigate('/admin/dashboard')}
            >
              <span className="admin-logo-grid-icon">
                <MciIcon name="view-grid" size={20} color="#F07D3B" />
              </span>
              <span className="admin-logo-text">RIDERS</span>
              <span className="admin-badge-tag">ADMIN</span>
            </button>
          </div>

          {/* DESKTOP CENTER LINKS */}
          <nav className="admin-desktop-nav" aria-label="Admin Navigation">
            {NAV_ITEMS.map((item) => {
              const IconComp = item.icon;
              const isActive = activeRoute === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`admin-nav-pill ${isActive ? 'active' : ''}`}
                  onClick={() => handleNav(item.path)}
                >
                  <IconComp size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* RIGHT PROFILE + HAMBURGER */}
          <div className="admin-navbar-right">
            <button
              type="button"
              className="admin-nav-profile-btn"
              onClick={handleEditProfile}
              title="Edit Admin Profile"
            >
              <img
                src={adminProfile.avatar || driverAvatar}
                alt={displayName}
                className="admin-nav-avatar"
              />
              <div className="admin-nav-profile-text">
                <span className="admin-nav-profile-name">{displayName}</span>
                <span className="admin-nav-profile-role">{displayRole}</span>
              </div>
              <FiEdit3 size={13} color="#F07D3B" style={{ marginLeft: 4 }} />
            </button>

            <button
              type="button"
              className="admin-nav-logout-desktop"
              onClick={handleLogout}
              title="Sign Out"
            >
              <IoLogOutOutline size={18} color="#8C531B" />
            </button>

            <button
              type="button"
              className="admin-hamburger-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <IoMenuOutline size={24} color="#1F2937" />
            </button>
          </div>
        </div>
      </header>

      {/* SLIDE-OVER DRAWER FOR MOBILE / TABLET */}
      {drawerOpen && (
        <div className="admin-drawer-overlay" onClick={() => setDrawerOpen(false)}>
          <aside className="admin-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer-header">
              <div className="admin-brand-row">
                <span className="admin-logo-grid-icon">
                  <MciIcon name="view-grid" size={20} color="#F07D3B" />
                </span>
                <span className="admin-logo-text">RIDERS</span>
              </div>
              <button
                type="button"
                className="admin-drawer-close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <IoCloseOutline size={22} color="#1F2937" />
              </button>
            </div>

            <button
              type="button"
              className="admin-drawer-profile-card"
              onClick={() => {
                setDrawerOpen(false);
                handleEditProfile();
              }}
            >
              <img
                src={adminProfile.avatar || driverAvatar}
                alt={displayName}
                className="admin-drawer-avatar"
              />
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div className="admin-drawer-name">{displayName}</div>
                <div className="admin-drawer-role">{displayRole}</div>
              </div>
              <FiEdit3 size={14} color="#F07D3B" />
            </button>

            <div className="admin-drawer-section-label">ADMINISTRATION</div>
            <nav className="admin-drawer-links">
              {NAV_ITEMS.map((item) => {
                const IconComp = item.icon;
                const isActive = activeRoute === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`admin-drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => handleNav(item.path)}
                  >
                    <IconComp size={18} color={isActive ? '#8C531B' : '#6E6663'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="admin-drawer-footer">
              <button
                type="button"
                className="admin-drawer-logout-btn"
                onClick={handleLogout}
              >
                <IoLogOutOutline size={18} color="#8C531B" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
