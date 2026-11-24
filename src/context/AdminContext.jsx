import React, { createContext, useContext, useState, useCallback } from 'react';
import { IoCheckmarkCircle } from 'react-icons/io5';
import driverAvatar from '../assets/driver_avatar.svg';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [adminProfile, setAdminProfile] = useState({
    name: 'Alex Uercer',
    email: 'alex.uercer@logistics.co',
    role: 'System Administrator',
  });

  // Global Edit Admin Profile Modal (accessible from Users page and Navbar/Drawer)
  const [showEditAdminModal, setShowEditAdminModal] = useState(false);
  const [editAdminName, setEditAdminName] = useState(adminProfile.name);
  const [editAdminEmail, setEditAdminEmail] = useState(adminProfile.email);
  const [editAdminRole, setEditAdminRole] = useState(adminProfile.role);
  const [saveAdminState, setSaveAdminState] = useState('IDLE');

  // Global Alert Dialog (replaces React Native Alert.alert seamlessly on web)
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

  const openEditAdminModal = useCallback(() => {
    setEditAdminName(adminProfile.name);
    setEditAdminEmail(adminProfile.email);
    setEditAdminRole(adminProfile.role);
    setSaveAdminState('IDLE');
    setShowEditAdminModal(true);
  }, [adminProfile]);

  const handleSaveAdminProfile = () => {
    if (!editAdminName.trim() || !editAdminEmail.trim()) {
      showAlert('Validation Error', 'Admin name and email address are required.');
      return;
    }

    setSaveAdminState('SAVING');
    setTimeout(() => {
      setSaveAdminState('SUCCESS');
      setAdminProfile({
        name: editAdminName,
        email: editAdminEmail,
        role: editAdminRole,
      });

      setTimeout(() => {
        setSaveAdminState('IDLE');
        setShowEditAdminModal(false);
      }, 900);
    }, 600);
  };

  return (
    <AdminContext.Provider
      value={{
        adminProfile,
        setAdminProfile,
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
              <img src={driverAvatar} alt={adminProfile.name} className="modal-admin-avatar" />
              <div>
                <h3 className="rn-modal-title">Edit Admin Profile</h3>
                <p className="rn-modal-sub" style={{ marginBottom: 0 }}>
                  Update your administrator details below.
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
                placeholder="Admin Name"
              />
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Admin Email</label>
              <input
                type="email"
                className="rn-modal-text-input"
                value={editAdminEmail}
                onChange={(e) => setEditAdminEmail(e.target.value)}
                placeholder="admin@riders.logistics"
              />
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Administrator Role</label>
              <input
                type="text"
                className="rn-modal-text-input"
                value={editAdminRole}
                onChange={(e) => setEditAdminRole(e.target.value)}
                placeholder="Role (e.g. System Admin)"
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
                  Profile Updated ✓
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
