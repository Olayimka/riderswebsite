import React, { useState } from 'react';
import {
  IoAdd,
  IoChevronDown,
  IoFilterOutline,
  IoCheckmarkCircleOutline,
  IoTrashOutline,
  IoChevronBack,
  IoChevronForward,
} from 'react-icons/io5';
import { FiEdit3, FiDownload, FiSliders, FiEdit2 } from 'react-icons/fi';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';
import driverAvatar from '../assets/driver_avatar.svg';

const INITIAL_USERS = [
  {
    id: 'usr-1',
    name: 'Julian Deakin',
    email: 'julian.deakin@logistics.co',
    role: 'Individual',
    status: 'ACTIVE NOW',
    activity: '32 Rides • Last used 2m ago',
  },
  {
    id: 'usr-2',
    name: 'Sarah Morales',
    email: 's.morales@fleetmaster.com',
    role: 'Business',
    status: 'PENDING APPROVAL',
    activity: '12 Rides • Registered 1h ago',
  },
  {
    id: 'usr-3',
    name: 'Hassan Karim',
    email: 'h.karim@independent.io',
    role: 'Individual',
    status: 'SUSPENDED',
    activity: '0 Rides • Suspended 3d ago',
  },
  {
    id: 'usr-4',
    name: 'Leo Chen',
    email: 'l.chen@globalship.net',
    role: 'Driver',
    status: 'ACTIVE',
    activity: '1,402 Rides • Last used 5h ago',
  },
];

export default function UsersPage() {
  const { adminProfile, openEditAdminModal, showAlert } = useAdmin();

  // Filter States
  const [accountTypeFilter, setAccountTypeFilter] = useState('All Accounts');
  const [accountStatusFilter, setAccountStatusFilter] = useState('All Statuses');
  const [lastActiveFilter, setLastActiveFilter] = useState('Anytime');

  // Create User Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('Individual');

  const [users, setUsers] = useState(INITIAL_USERS);

  const handleExportData = () => {
    showAlert(
      'Export Ecosystem Data',
      'Account data export (1,280 accounts) generated in CSV/JSON format. Download initiated.'
    );
  };

  const handleCreateUserSubmit = (e) => {
    if (e) e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) {
      showAlert('Validation Error', 'Please enter user name and email address.');
      return;
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      status: 'ACTIVE NOW',
      activity: '0 Rides • Joined just now',
    };

    setUsers((prev) => [newUser, ...prev]);
    setShowCreateModal(false);
    setNewUserName('');
    setNewUserEmail('');
    showAlert('User Created', `New ${newUserRole} account created for ${newUserName}.`);
  };

  const handleToggleSuspend = (id, currentStatus) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = currentStatus === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
    showAlert(
      'Status Updated',
      `Account status modified to ${currentStatus === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED'}.`
    );
  };

  const handleApproveUser = (id) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: 'ACTIVE NOW' } : u)));
    showAlert('Account Approved', 'Business entity verification approved and activated.');
  };

  const handleDeleteUser = (id) => {
    showAlert('Delete Account', 'Are you sure you want to delete this account node?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setUsers((prev) => prev.filter((u) => u.id !== id)),
      },
    ]);
  };

  const filteredUsers = users.filter((u) => {
    if (accountTypeFilter !== 'All Accounts' && u.role !== accountTypeFilter) {
      return false;
    }
    if (accountStatusFilter !== 'All Statuses') {
      if (
        accountStatusFilter === 'Active Now' &&
        u.status !== 'ACTIVE NOW' &&
        u.status !== 'ACTIVE'
      ) {
        return false;
      }
      if (accountStatusFilter === 'Pending Approval' && u.status !== 'PENDING APPROVAL') {
        return false;
      }
      if (accountStatusFilter === 'Suspended' && u.status !== 'SUSPENDED') {
        return false;
      }
    }
    if (lastActiveFilter !== 'Anytime') {
      if (
        lastActiveFilter === 'Today' &&
        !u.activity.includes('m ago') &&
        !u.activity.includes('h ago') &&
        !u.activity.includes('now')
      ) {
        return false;
      }
      if (lastActiveFilter === 'This Week' && u.activity.includes('3d ago')) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer
        activeRoute="Users"
        adminName={adminProfile.name}
        adminRole={adminProfile.role}
        onEditProfilePress={openEditAdminModal}
      />

      <main className="admin-container">
        {/* ADMINISTRATION PAGE HEADER */}
        <section className="users-header-card">
          <div>
            <div className="admin-breadcrumb-label">ADMINISTRATION</div>
            <h1 className="admin-page-title">User Management</h1>
          </div>

          {/* ALEX UERCER ADMIN PROFILE CARD */}
          <button
            type="button"
            className="users-admin-profile-card"
            onClick={openEditAdminModal}
          >
            <img
              src={driverAvatar}
              alt={adminProfile.name}
              className="users-admin-header-avatar"
            />
            <div style={{ marginLeft: 8, textAlign: 'left' }}>
              <div className="users-admin-header-name">{adminProfile.name}</div>
              <div className="users-admin-header-role">{adminProfile.role}</div>
            </div>
            <FiEdit3 size={14} color="#F07D3B" style={{ marginLeft: 8 }} />
          </button>

          {/* TWO ACTION BUTTONS */}
          <div className="users-header-actions-row">
            <button type="button" className="users-export-btn" onClick={handleExportData}>
              <FiDownload size={16} color="#1F2937" style={{ marginRight: 6 }} />
              <span>Export Data</span>
            </button>

            <button
              type="button"
              className="users-create-btn"
              onClick={() => setShowCreateModal(true)}
            >
              <IoAdd size={18} color="#FFFFFF" style={{ marginRight: 4 }} />
              <span>Create New User</span>
            </button>
          </div>

          {/* SUBTITLE */}
          <p className="users-sub-under-buttons">
            Oversee your ecosystem. Manage permissions, track activity, and ensure seamless
            coordination across all nodes.
          </p>
        </section>

        {/* FILTER CONTROLS BAR */}
        <section className="users-filter-card">
          <div className="users-filter-controls-grid">
            <div className="users-filter-group">
              <div className="users-filter-label">ACCOUNT TYPE</div>
              <button
                type="button"
                className="rn-filter-dropdown"
                onClick={() =>
                  showAlert('Account Type', 'Select filter type:', [
                    { text: 'All Accounts', onPress: () => setAccountTypeFilter('All Accounts') },
                    { text: 'Individual', onPress: () => setAccountTypeFilter('Individual') },
                    { text: 'Business', onPress: () => setAccountTypeFilter('Business') },
                    { text: 'Driver', onPress: () => setAccountTypeFilter('Driver') },
                  ])
                }
              >
                <span className="rn-dropdown-value-text">{accountTypeFilter}</span>
                <IoChevronDown size={14} color="#6E6663" />
              </button>
            </div>

            <div className="users-filter-group">
              <div className="users-filter-label">ACCOUNT STATUS</div>
              <button
                type="button"
                className="rn-filter-dropdown"
                onClick={() =>
                  showAlert('Account Status', 'Select status filter:', [
                    { text: 'All Statuses', onPress: () => setAccountStatusFilter('All Statuses') },
                    { text: 'Active Now', onPress: () => setAccountStatusFilter('Active Now') },
                    {
                      text: 'Pending Approval',
                      onPress: () => setAccountStatusFilter('Pending Approval'),
                    },
                    { text: 'Suspended', onPress: () => setAccountStatusFilter('Suspended') },
                  ])
                }
              >
                <span className="rn-dropdown-value-text">{accountStatusFilter}</span>
                <IoChevronDown size={14} color="#6E6663" />
              </button>
            </div>

            <div className="users-filter-group">
              <div className="users-filter-label">LAST ACTIVE</div>
              <button
                type="button"
                className="rn-filter-dropdown"
                onClick={() =>
                  showAlert('Last Active', 'Select time filter:', [
                    { text: 'Anytime', onPress: () => setLastActiveFilter('Anytime') },
                    { text: 'Today', onPress: () => setLastActiveFilter('Today') },
                    { text: 'This Week', onPress: () => setLastActiveFilter('This Week') },
                  ])
                }
              >
                <span className="rn-dropdown-value-text">{lastActiveFilter}</span>
                <IoChevronDown size={14} color="#6E6663" />
              </button>
            </div>

            <button
              type="button"
              className="users-apply-filter-btn"
              onClick={() =>
                showAlert('Filters Applied', `Showing ${filteredUsers.length} matching accounts.`)
              }
            >
              <FiSliders size={14} color="#FFFFFF" style={{ marginRight: 6 }} />
              <span>Apply Filters</span>
            </button>
          </div>
        </section>

        {/* USERS LIST / TABLE */}
        <section className="rn-table-card">
          <div className="rn-table-header-row users-table-grid">
            <span className="rn-th-text">USER IDENTITY</span>
            <span className="rn-th-text">ACCOUNT ROLE</span>
            <span className="rn-th-text">STATUS</span>
            <span className="rn-th-text">ACTIVITY</span>
            <span className="rn-th-text" style={{ textAlign: 'right' }}>
              OPERATIONS
            </span>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="rn-empty-container">
              <IoFilterOutline size={32} color="#9CA3AF" />
              <div className="rn-empty-title">No matching accounts found</div>
              <div className="rn-empty-sub">Try adjusting your filter options above.</div>
            </div>
          ) : (
            filteredUsers.map((u) => {
              const statusClass =
                u.status === 'ACTIVE NOW' || u.status === 'ACTIVE'
                  ? 'active'
                  : u.status === 'PENDING APPROVAL'
                  ? 'pending'
                  : 'suspended';

              return (
                <div key={u.id} className="rn-table-row users-table-grid">
                  {/* USER IDENTITY */}
                  <div className="users-identity-col">
                    <img src={driverAvatar} alt={u.name} className="users-avatar" />
                    <div style={{ minWidth: 0 }}>
                      <div className="users-name-text">{u.name}</div>
                      <div className="users-email-text">{u.email}</div>
                    </div>
                  </div>

                  {/* ACCOUNT ROLE */}
                  <div className="rn-cell-with-label" data-label="ROLE">
                    <span className="users-role-badge">{u.role}</span>
                  </div>

                  {/* STATUS */}
                  <div className="rn-cell-with-label" data-label="STATUS">
                    <span className={`users-status-badge ${statusClass}`}>
                      <span className={`users-status-dot ${statusClass}`} />
                      <span>{u.status}</span>
                    </span>
                  </div>

                  {/* ACTIVITY */}
                  <div className="rn-cell-with-label" data-label="ACTIVITY">
                    <span className="users-activity-text">{u.activity}</span>
                  </div>

                  {/* OPERATIONS */}
                  <div className="users-operations-col">
                    {u.status === 'SUSPENDED' ? (
                      <button
                        type="button"
                        className="users-reactivate-btn"
                        onClick={() => handleToggleSuspend(u.id, u.status)}
                      >
                        REACTIVATE
                      </button>
                    ) : (
                      <div className="users-op-icons-row">
                        {u.status === 'PENDING APPROVAL' && (
                          <button
                            type="button"
                            className="users-op-icon-btn"
                            title="Approve Account"
                            onClick={() => handleApproveUser(u.id)}
                          >
                            <IoCheckmarkCircleOutline size={18} color="#0D9488" />
                          </button>
                        )}

                        <button
                          type="button"
                          className="users-op-icon-btn"
                          title="Edit Permissions"
                          onClick={() =>
                            showAlert('Edit Permissions', `Editing account node ${u.name}...`)
                          }
                        >
                          <FiEdit2 size={15} color="#6E6663" />
                        </button>

                        <button
                          type="button"
                          className="users-op-icon-btn"
                          title="Suspend Account"
                          onClick={() => handleToggleSuspend(u.id, u.status)}
                        >
                          <MciIcon name="block-helper" size={15} color="#EF4444" />
                        </button>

                        {u.status === 'PENDING APPROVAL' && (
                          <button
                            type="button"
                            className="users-op-icon-btn"
                            title="Delete Account"
                            onClick={() => handleDeleteUser(u.id)}
                          >
                            <IoTrashOutline size={15} color="#EF4444" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </section>

        {/* PAGINATION */}
        <div className="rn-pagination-row">
          <span className="rn-showing-text">
            Showing {filteredUsers.length} of 1,280 accounts
          </span>
          <div className="rn-pages-row">
            <button type="button" className="rn-page-btn" aria-label="Previous page">
              <IoChevronBack size={14} color="#6E6663" />
            </button>
            <button type="button" className="rn-page-btn active">
              1
            </button>
            <button type="button" className="rn-page-btn">
              2
            </button>
            <button type="button" className="rn-page-btn">
              3
            </button>
            <span className="rn-page-dots">...</span>
            <button type="button" className="rn-page-btn">
              42
            </button>
            <button type="button" className="rn-page-btn" aria-label="Next page">
              <IoChevronForward size={14} color="#6E6663" />
            </button>
          </div>
        </div>
      </main>

      {/* CREATE NEW USER MODAL */}
      {showCreateModal && (
        <div
          className="rn-modal-overlay"
          onClick={() => setShowCreateModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="rn-modal-card"
            style={{ maxWidth: 420 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateUserSubmit}
          >
            <div className="rn-modal-handle" />
            <h3 className="rn-modal-title">Create New Account Node</h3>
            <p className="rn-modal-sub">
              Enter identity credentials to add a new account to the network.
            </p>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Full Name</label>
              <input
                type="text"
                className="rn-modal-text-input"
                placeholder="e.g. Marcus Thorne"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
              />
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Email Address</label>
              <input
                type="email"
                className="rn-modal-text-input"
                placeholder="marcus@logistics.co"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
              />
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Account Role</label>
              <div className="users-role-selector-row">
                {['Individual', 'Business', 'Driver'].map((role) => {
                  const isSel = newUserRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      className={`users-role-select-pill ${isSel ? 'active' : ''}`}
                      onClick={() => setNewUserRole(role)}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="users-submit-create-btn">
              Create User Account
            </button>

            <button
              type="button"
              className="rn-cancel-modal-btn"
              onClick={() => setShowCreateModal(false)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
