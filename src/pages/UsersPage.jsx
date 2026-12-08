import React, { useState, useEffect, useCallback } from 'react';
import { IoSearchOutline, IoCloseCircle, IoPeopleOutline, IoRefresh } from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { rideApiService } from '../services/rideApiService';
import { useAdmin } from '../context/AdminContext';

const ROLE_TABS = ['All Accounts', 'Individual', 'Driver', 'Admin'];

export default function UsersPage() {
  const { isAuthenticated, authLoading } = useAdmin();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Accounts');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await rideApiService.getAdminUsers({
        role: roleFilter,
        search: searchQuery.trim() || undefined,
      });
      const list = res?.data || [];
      if (Array.isArray(list)) {
        setUsers(
          list.map((u) => ({
            id: u._id || u.id,
            username: u.username || 'Unnamed User',
            email: u.email || '',
            phone: u.phone || '',
            role: u.role || 'user',
            isVerified: Boolean(u.isVerified),
            verificationStatus: u.verificationStatus,
            tripsTaken: u.tripsTaken || 0,
            rating: u.rating || 5.0,
            createdAt: u.createdAt,
          }))
        );
      } else {
        setUsers([]);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load registered accounts.');
    } finally {
      setLoading(false);
    }
  }, [roleFilter, searchQuery]);

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    const timer = setTimeout(() => fetchUsers(), 250);
    return () => clearTimeout(timer);
  }, [authLoading, isAuthenticated, fetchUsers]);

  const roleBadgeLabel = (role) => {
    if (role === 'driver') return 'DRIVER';
    if (role === 'admin') return 'ADMIN';
    return 'CUSTOMER';
  };

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Users" />

      <main className="admin-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div>
            <div className="admin-breadcrumb-label">USER MANAGEMENT</div>
            <h1 className="admin-page-title">Users Directory</h1>
            <p className="admin-page-sub">
              {loading ? 'Loading accounts...' : `${users.length} registered accounts loaded from server`}
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            disabled={loading}
            title="Refresh users"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: '#FFFFFF',
              border: '1px solid #EFEAE7',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IoRefresh size={18} color="#F07D3B" />
          </button>
        </div>

        {/* SEARCH BAR */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            border: '1px solid #EFEAE7',
            padding: '0 14px',
            height: 46,
          }}
        >
          <IoSearchOutline size={18} color="#6E6663" style={{ marginRight: 8 }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: 14,
              color: '#1F2937',
              backgroundColor: 'transparent',
            }}
          />
          {searchQuery.length > 0 && (
            <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear search">
              <IoCloseCircle size={18} color="#9CA3AF" />
            </button>
          )}
        </div>

        {/* ROLE FILTER PILLS */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {ROLE_TABS.map((tab) => {
            const active = roleFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setRoleFilter(tab)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 12,
                  fontSize: 12,
                  fontWeight: 700,
                  backgroundColor: active ? '#F07D3B' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#6E6663',
                  border: `1px solid ${active ? '#F07D3B' : '#EFEAE7'}`,
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <span className="rn-spinner" style={{ borderTopColor: '#F07D3B', borderColor: '#F3ECE9' }} />
            <p className="admin-page-sub" style={{ marginTop: 12 }}>
              Loading registered accounts...
            </p>
          </div>
        ) : error ? (
          <div className="admin-card" style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ color: '#DC2626', fontWeight: 700, marginBottom: 12 }}>{error}</p>
            <button
              type="button"
              onClick={fetchUsers}
              className="login-init-btn"
              style={{ maxWidth: 180, margin: '0 auto', height: 40 }}
            >
              Retry
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <IoPeopleOutline size={38} color="#9CA3AF" />
            <h3 style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: '#1F2937' }}>
              No Accounts Found
            </h3>
            <p className="admin-page-sub" style={{ marginTop: 4 }}>
              No users match your current search or role filter.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 12,
            }}
          >
            {users.map((u) => (
              <div
                key={u.id}
                className="admin-card"
                style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 21,
                      backgroundColor: '#FFF0E6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      color: '#F07D3B',
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {(u.username || 'U').charAt(0).toUpperCase()}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 15,
                        color: '#1F2937',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {u.username}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: '#6E6663',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {u.email}
                    </div>
                    {!!u.phone && (
                      <div style={{ fontSize: 12, color: '#8C531B', marginTop: 2 }}>{u.phone}</div>
                    )}
                  </div>

                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 800,
                      backgroundColor:
                        u.role === 'driver'
                          ? '#FFF0E6'
                          : u.role === 'admin'
                          ? '#EDE9FE'
                          : '#E0F2FE',
                      color:
                        u.role === 'driver'
                          ? '#C2410C'
                          : u.role === 'admin'
                          ? '#6D28D9'
                          : '#0369A1',
                    }}
                  >
                    {roleBadgeLabel(u.role)}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 10,
                    borderTop: '1px solid #F3ECE9',
                    fontSize: 12,
                    color: '#6E6663',
                  }}
                >
                  <span>
                    {u.tripsTaken} Trips • {u.isVerified ? 'Verified' : 'Unverified'}
                  </span>
                  {u.createdAt && (
                    <span>
                      Joined{' '}
                      {new Date(u.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
