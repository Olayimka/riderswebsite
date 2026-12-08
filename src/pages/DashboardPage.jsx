import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoRefresh,
  IoPricetagOutline,
  IoShieldCheckmarkOutline,
  IoPeopleOutline,
  IoChatbubblesOutline,
} from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { MciIcon } from '../components/Icons';
import { rideApiService } from '../services/rideApiService';
import { useAdmin } from '../context/AdminContext';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, authLoading } = useAdmin();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [overview, setOverview] = useState({
    totalUsers: 0,
    totalDrivers: 0,
    activeDrivers: 0,
    pendingDrivers: 0,
    activeRides: 0,
    completedRides: 0,
    totalRevenue: 0,
    totalCommission: 0,
  });

  const [dailyChart, setDailyChart] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);

  const fetchDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');

    try {
      const res = await rideApiService.getAdminOverview();
      const data = res?.data;
      if (data) {
        setOverview({
          totalUsers: data.totalUsers || 0,
          totalDrivers: data.totalDrivers || 0,
          activeDrivers: data.activeDrivers || 0,
          pendingDrivers: data.pendingDrivers || 0,
          activeRides: data.activeRides || 0,
          completedRides: data.completedRides || 0,
          totalRevenue: data.totalRevenue || 0,
          totalCommission: data.totalCommission || 0,
        });
        setDailyChart(Array.isArray(data.dailyChart) ? data.dailyChart : []);
        setRecentEvents(Array.isArray(data.recentEvents) ? data.recentEvents : []);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load platform overview.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      fetchDashboard();
    }
  }, [authLoading, isAuthenticated, fetchDashboard]);

  const maxDailyRides = Math.max(1, ...dailyChart.map((d) => d.rides || 0));

  const formatRelativeTime = (iso) => {
    if (!iso) return '';
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Dashboard" />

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
            <div className="admin-breadcrumb-label">OPERATIONS CONTROL</div>
            <h1 className="admin-page-title">Operations Overview</h1>
            <p className="admin-page-sub">Live metrics synced from backend</p>
          </div>

          <button
            type="button"
            onClick={() => fetchDashboard(true)}
            disabled={loading || refreshing}
            title="Refresh overview"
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

        {loading ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <span className="rn-spinner" style={{ borderTopColor: '#F07D3B', borderColor: '#F3ECE9' }} />
            <p className="admin-page-sub" style={{ marginTop: 12 }}>
              Fetching live platform data...
            </p>
          </div>
        ) : error ? (
          <div className="admin-card" style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ color: '#DC2626', fontWeight: 700, marginBottom: 12 }}>{error}</p>
            <button
              type="button"
              onClick={() => fetchDashboard()}
              className="login-init-btn"
              style={{ maxWidth: 180, margin: '0 auto', height: 40 }}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* KPI GRID (REAL COUNTS ONLY) */}
            <section className="dashboard-kpi-grid">
              <div className="dashboard-kpi-card">
                <div className="dashboard-kpi-top">
                  <span className="dashboard-kpi-label">TOTAL ACCOUNTS</span>
                </div>
                <div className="dashboard-kpi-value">{overview.totalUsers.toLocaleString()}</div>
                <div className="admin-page-sub" style={{ marginTop: 4 }}>
                  {overview.totalDrivers} fleet drivers
                </div>
              </div>

              <div className="dashboard-kpi-card">
                <div className="dashboard-kpi-top">
                  <span className="dashboard-kpi-label">VERIFIED DRIVERS</span>
                </div>
                <div className="dashboard-kpi-value">{overview.activeDrivers.toLocaleString()}</div>
                <div
                  className="admin-page-sub"
                  style={{
                    marginTop: 4,
                    color: overview.pendingDrivers > 0 ? '#D97706' : undefined,
                  }}
                >
                  {overview.pendingDrivers} pending review
                </div>
              </div>

              <div className="dashboard-kpi-card">
                <div className="dashboard-kpi-top">
                  <span className="dashboard-kpi-label">ACTIVE BOOKINGS</span>
                </div>
                <div className="dashboard-kpi-value">{overview.activeRides.toLocaleString()}</div>
                <div className="admin-page-sub" style={{ marginTop: 4 }}>
                  {overview.completedRides} completed
                </div>
              </div>

              <div className="dashboard-kpi-card">
                <div className="dashboard-kpi-top">
                  <span className="dashboard-kpi-label">TOTAL REVENUE</span>
                </div>
                <div className="dashboard-kpi-value" style={{ color: '#0D9488' }}>
                  ₦{overview.totalRevenue.toLocaleString('en-NG')}
                </div>
                <div className="admin-page-sub" style={{ marginTop: 4 }}>
                  Comm: ₦{overview.totalCommission.toLocaleString('en-NG')}
                </div>
              </div>
            </section>

            {/* MANAGEMENT SHORTCUTS */}
            <section className="admin-card">
              <h2 className="admin-card-title" style={{ marginBottom: 14 }}>
                Management Shortcuts
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: 12,
                }}
              >
                <button
                  type="button"
                  onClick={() => navigate('/admin/pricing')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#FAF7F5',
                    border: '1px solid #EFEAE7',
                    fontWeight: 700,
                    color: '#1F2937',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#FFF0E6',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IoPricetagOutline size={18} color="#F07D3B" />
                  </span>
                  <span>Set Prices</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admin/verification')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#FAF7F5',
                    border: '1px solid #EFEAE7',
                    fontWeight: 700,
                    color: '#1F2937',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#FEF3C7',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IoShieldCheckmarkOutline size={18} color="#D97706" />
                  </span>
                  <span>Verify ({overview.pendingDrivers})</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admin/users')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#FAF7F5',
                    border: '1px solid #EFEAE7',
                    fontWeight: 700,
                    color: '#1F2937',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#E0F2FE',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IoPeopleOutline size={18} color="#0284C7" />
                  </span>
                  <span>Users</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/admin/support')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#FAF7F5',
                    border: '1px solid #EFEAE7',
                    fontWeight: 700,
                    color: '#1F2937',
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#E6F4F1',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IoChatbubblesOutline size={18} color="#0D9488" />
                  </span>
                  <span>Support</span>
                </button>
              </div>
            </section>

            {/* 7-DAY COMPLETED TRIPS & LIVE PLATFORM ACTIVITY */}
            <div className="dashboard-bottom-grid">
              <section className="admin-card">
                <div className="dashboard-card-header-row">
                  <h2 className="admin-card-title">7-Day Completed Trips</h2>
                </div>
                {dailyChart.length === 0 ? (
                  <p className="admin-page-sub" style={{ padding: '24px 0', textAlign: 'center' }}>
                    No completed trips recorded in the past 7 days.
                  </p>
                ) : (
                  <div className="dashboard-chart-row" style={{ alignItems: 'flex-end', gap: 10 }}>
                    {dailyChart.map((point, idx) => {
                      const barHeight = Math.max(10, Math.round(((point.rides || 0) / maxDailyRides) * 110));
                      return (
                        <div
                          key={`${point.label}-${idx}`}
                          style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <span style={{ fontSize: 11, fontWeight: 700, color: '#1F2937' }}>
                            {point.rides || 0}
                          </span>
                          <div
                            style={{
                              width: '100%',
                              maxWidth: 36,
                              height: barHeight,
                              borderRadius: 8,
                              backgroundColor: point.rides > 0 ? '#F07D3B' : '#EFEAE7',
                            }}
                          />
                          <span style={{ fontSize: 11, color: '#6E6663', fontWeight: 600 }}>
                            {point.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="admin-card">
                <div className="dashboard-card-header-row">
                  <h2 className="admin-card-title">Live Platform Activity</h2>
                </div>
                {recentEvents.length === 0 ? (
                  <p className="admin-page-sub" style={{ padding: '24px 0', textAlign: 'center' }}>
                    No platform activity recorded yet.
                  </p>
                ) : (
                  <div className="dashboard-events-list">
                    {recentEvents.map((ev) => {
                      const iconBg =
                        ev.type === 'success'
                          ? '#E6F4F1'
                          : ev.type === 'error'
                          ? '#FEE2E2'
                          : '#FFF0E6';
                      const iconColor =
                        ev.type === 'success'
                          ? '#0D9488'
                          : ev.type === 'error'
                          ? '#EF4444'
                          : '#F07D3B';
                      const iconName =
                        ev.type === 'success'
                          ? 'check-circle-outline'
                          : ev.type === 'error'
                          ? 'alert-triangle-outline'
                          : 'truck-delivery-outline';

                      return (
                        <div key={ev.id} className="dashboard-event-row">
                          <div className="dashboard-event-icon" style={{ backgroundColor: iconBg }}>
                            <MciIcon name={iconName} size={18} color={iconColor} />
                          </div>
                          <div className="dashboard-event-text">
                            <div className="dashboard-event-title">{ev.title}</div>
                            <div className="dashboard-event-time">
                              {ev.subtitle}
                              {ev.time ? ` • ${formatRelativeTime(ev.time)}` : ''}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
