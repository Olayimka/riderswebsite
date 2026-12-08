import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { IoCheckmarkCircle } from 'react-icons/io5';
import driverAvatar from '../assets/driver_avatar.svg';
import { authService } from '../services/authService';

const AdminContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem('adminUser');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => readStoredUser());
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [authLoading, setAuthLoading] = useState(() => Boolean(localStorage.getItem('token')));

  // Global Edit Admin Profile Modal
  const [showEditAdminModal, setShowEditAdminModal] = useState(false);
  const [editAdminName, setEditAdminName] = useState('');
  const [editAdminPhone, setEditAdminPhone] = useState('');
  const [saveAdminState, setSaveAdminState] = useState('IDLE');

  // Global Alert Dialog
  const [alertConfig, setAlertConfig] = useState(null);

  const showAlert = useCallback((title, message, buttons) => {
    setAlertConfig({
      title,
      message,
      buttons:
        buttons && buttons.length > 0
          ? buttons
          : [{ text: 'OK', style: 'default' }],
    });
  }, []);

  const closeAlert = useCallback(() => {
    setAlertConfig(null);
  }, []);

  const persistSession = useCallback((newToken, user) => {
    if (newToken) {
      localStorage.setItem('token', newToken);
      setToken(newToken);
    }
    if (user) {
      localStorage.setItem('adminUser', JSON.stringify(user));
      setAdminUser(user);
    }
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminUser');
    setToken(null);
    setAdminUser(null);
  }, []);

  // Verify existing token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    authService
      .getMe()
      .then((res) => {
        if (!active) return;
        const user = res?.data?.user || res?.user || res?.data;
        if (user && user.role === 'admin') {
          persistSession(storedToken, user);
        } else {
          clearSession();
        }
      })
      .catch(() => {
        if (!active) return;
        clearSession();
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, [persistSession, clearSession]);

  const loginAdmin = useCallback(
    async ({ email, password }) => {
      const res = await authService.adminLogin({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });
      const data = res?.data || res;
      const accessToken = data?.token || res?.token;
      const user = data?.user || res?.user;

      if (!accessToken || !user || user.role !== 'admin') {
        throw new Error('Access denied. Administrator privileges required.');
      }

      persistSession(accessToken, user);
      return user;
    },
    [persistSession]
  );

  const registerAdmin = useCallback(
    async ({ username, email, phone, password, adminSecretKey }) => {
      const res = await authService.adminRegister({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : undefined,
        password: password.trim(),
        adminSecretKey: adminSecretKey.trim(),
      });
      const data = res?.data || res;
      const accessToken = data?.token || res?.token;
      const user = data?.user || res?.user;

      if (!accessToken || !user) {
        throw new Error('Could not complete administrator registration.');
      }

      persistSession(accessToken, user);
      return user;
    },
    [persistSession]
  );

  const logoutAdmin = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const openEditAdminModal = useCallback(() => {
    setEditAdminName(adminUser?.username || '');
    setEditAdminPhone(adminUser?.phone || '');
    setSaveAdminState('IDLE');
    setShowEditAdminModal(true);
  }, [adminUser]);

  const handleSaveAdminProfile = async () => {
    if (!editAdminName.trim()) {
      showAlert('Validation Error', 'Admin name is required.');
      return;
    }

    setSaveAdminState('SAVING');
    try {
      const res = await authService.updateProfile({
        username: editAdminName.trim(),
        phone: editAdminPhone.trim() || undefined,
      });
      const updatedUser = res?.data?.user || res?.user || {
        ...adminUser,
        username: editAdminName.trim(),
        phone: editAdminPhone.trim(),
      };
      persistSession(token, updatedUser);
      setSaveAdminState('SUCCESS');

      setTimeout(() => {
        setSaveAdminState('IDLE');
        setShowEditAdminModal(false);
      }, 800);
    } catch (err) {
      setSaveAdminState('IDLE');
      showAlert('Update Failed', err?.message || 'Unable to update administrator profile.');
    }
  };

  const isAuthenticated = Boolean(token && adminUser && adminUser.role === 'admin');

  const adminProfile = {
    name: adminUser?.username || 'Admin',
    email: adminUser?.email || '',
    role: adminUser?.role === 'admin' ? 'Administrator' : '',
    avatar: adminUser?.avatar || '',
  };

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        adminProfile,
        isAuthenticated,
        authLoading,
        loginAdmin,
        registerAdmin,
        logoutAdmin,
        openEditAdminModal,
        showAlert,
      }}
    >
      {children}

      {/* EDIT ADMIN PROFILE MODAL */}
      {showEditAdminModal && (
        <div
          className="rn-modal-overlay"
          onClick={() => setShowEditAdminModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="rn-modal-card" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <div className="rn-modal-handle" />
            <div className="admin-modal-avatar-row">
              <img
                src={adminProfile.avatar || driverAvatar}
                alt={adminProfile.name}
                className="modal-admin-avatar"
              />
              <div>
                <h3 className="rn-modal-title">Edit Admin Profile</h3>
                <p className="rn-modal-sub" style={{ marginBottom: 0 }}>
                  {adminProfile.email}
                </p>
              </div>
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Admin Full Name</label>
              <input
                type="text"
                className="rn-modal-text-input"
                value={editAdminName}
                onChange={(e) => setEditAdminName(e.target.value)}
                placeholder="Enter full name"
              />
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Phone Number</label>
              <input
                type="tel"
                className="rn-modal-text-input"
                value={editAdminPhone}
                onChange={(e) => setEditAdminPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <button
              type="button"
              className={`rn-save-admin-btn ${saveAdminState === 'SUCCESS' ? 'success' : ''}`}
              onClick={handleSaveAdminProfile}
              disabled={saveAdminState !== 'IDLE'}
            >
              {saveAdminState === 'SAVING' ? (
                <span className="rn-spinner" />
              ) : saveAdminState === 'SUCCESS' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <IoCheckmarkCircle size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  Profile Updated
                </span>
              ) : (
                'Save Admin Profile'
              )}
            </button>

            <button
              type="button"
              className="rn-cancel-modal-btn"
              onClick={() => setShowEditAdminModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* CUSTOM ALERT / PICKER MODAL */}
      {alertConfig && (
        <div
          className="rn-modal-overlay"
          onClick={closeAlert}
          role="alertdialog"
          aria-modal="true"
        >
          <div className="rn-alert-card" onClick={(e) => e.stopPropagation()}>
            <div className="rn-modal-handle" />
            <h3 className="rn-alert-title">{alertConfig.title}</h3>
            {alertConfig.message && <p className="rn-alert-message">{alertConfig.message}</p>}

            <div
              className={`rn-alert-buttons ${
                alertConfig.buttons.length > 2 ? 'vertical' : 'horizontal'
              }`}
            >
              {alertConfig.buttons.map((btn, idx) => {
                const isDestructive = btn.style === 'destructive';
                const isCancel = btn.style === 'cancel';
                const isSingleOk = alertConfig.buttons.length === 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`rn-alert-btn ${
                      isDestructive
                        ? 'destructive'
                        : isCancel
                        ? 'cancel'
                        : isSingleOk
                        ? 'primary'
                        : 'option'
                    }`}
                    onClick={() => {
                      closeAlert();
                      if (btn.onPress) btn.onPress();
                    }}
                  >
                    {btn.text}
                  </button>
                );
              })}
            </div>

            {alertConfig.buttons.length > 2 && (
              <button type="button" className="rn-cancel-modal-btn" onClick={closeAlert}>
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return ctx;
}
