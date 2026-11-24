import React, { useState } from 'react';
import { IoChevronDown, IoCar } from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';
import mapImg from '../assets/map.svg';

const METRIC_CARDS = [
  { title: 'TOTAL USERS', val: '12,450', change: '+12%', isPos: true },
  { title: 'ACTIVE DRIVERS', val: '1,204', change: '+5%', isPos: true },
  { title: 'ACTIVE BOOKINGS', val: '432', change: '-2%', isPos: false },
  { title: 'REVENUE', val: '$84,200', change: '+15%', isPos: true },
];

const LIVE_EVENTS = [
  {
    id: 'e-1',
    title: 'Driver #1204 picked up package',
    time: '2 minutes ago • Zone A-4',
    icon: 'truck-delivery-outline',
    bg: '#E6F4F1',
    color: '#0D9488',
  },
  {
    id: 'e-2',
    title: "New business 'Atelier Co' registered",
    time: '14 minutes ago • Corporate',
    icon: 'office-building-outline',
    bg: '#FFF0E6',
    color: '#F07D3B',
  },
  {
    id: 'e-3',
    title: 'Delay reported on Route 7',
    time: '45 minutes ago • Traffic Incident',
    icon: 'alert-triangle-outline',
    bg: '#FEE2E2',
    color: '#EF4444',
  },
  {
    id: 'e-4',
    title: 'Payment verified: #ORD-9932',
    time: '1 hour ago • Stripe Node',
    icon: 'check-circle-outline',
    bg: '#E6F4F1',
    color: '#0D9488',
  },
];

const BAR_HEIGHTS = [45, 60, 35, 75, 48, 65, 30, 55, 82, 40, 78];

export default function DashboardPage() {
  const { showAlert } = useAdmin();
  const [selectedChartPeriod, setSelectedChartPeriod] = useState('Last 30 Days');

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Dashboard" />

      <main className="admin-container">
        {/* LIVE PING STATUS BANNER */}
        <div className="dash-ping-banner">
          <div className="dash-ping-dot-row">
            <span className="dash-brown-dot" />
            <span className="dash-ping-text">All logistics nodes operational.</span>
          </div>
          <span className="dash-last-ping-text">LAST PING: 2S AGO</span>
        </div>

        {/* METRICS GRID */}
        <section className="dash-metrics-grid">
          {METRIC_CARDS.map((m) => (
            <div key={m.title} className="dash-metric-card">
              <div className="dash-metric-header-row">
                <span className="dash-metric-label">{m.title}</span>
                <span className={`dash-change-badge ${m.isPos ? 'pos' : 'neg'}`}>
                  {m.change}
                </span>
              </div>
              <div className="dash-metric-val">{m.val}</div>
            </div>
          ))}
        </section>

        {/* MAIN BODY FLEX / GRID ROW */}
        <section className="dash-body-row">
          {/* ACTIVITY TRENDS CHART CARD */}
          <div className="dash-chart-card">
            <div className="dash-chart-header-row">
              <div>
                <h2 className="dash-chart-title">Activity Trends</h2>
                <p className="dash-chart-sub">Logistics node volume &amp; delivery metrics</p>
              </div>

              <button
                type="button"
                className="dash-period-dropdown-btn"
                onClick={() =>
                  showAlert('Filter Period', 'Select chart time range:', [
                    { text: 'Last 7 Days', onPress: () => setSelectedChartPeriod('Last 7 Days') },
                    { text: 'Last 30 Days', onPress: () => setSelectedChartPeriod('Last 30 Days') },
                    { text: 'Last 90 Days', onPress: () => setSelectedChartPeriod('Last 90 Days') },
                  ])
                }
              >
                <span>{selectedChartPeriod}</span>
                <IoChevronDown size={14} color="#1F2937" style={{ marginLeft: 4 }} />
              </button>
            </div>

            {/* BARS GRAPH PREVIEW */}
            <div className="dash-bars-container">
              {BAR_HEIGHTS.map((h, i) => {
                const isHighlight = i === 4 || i === 8;
                return (
                  <div key={i} className="dash-bar-column">
                    <div
                      className={`dash-bar-fill ${isHighlight ? 'highlight' : 'default'}`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="dash-chart-dates-row">
              <span className="dash-chart-date-label">01 OCT</span>
              <span className="dash-chart-date-label">10 OCT</span>
              <span className="dash-chart-date-label">20 OCT</span>
              <span className="dash-chart-date-label">30 OCT</span>
            </div>
          </div>

          {/* LIVE FEED SIDEBAR CARD */}
          <div className="dash-live-feed-card">
            <h2 className="dash-live-feed-title">Live Feed</h2>
            <p className="dash-live-feed-sub">Real-time ecosystem events</p>

            <div className="dash-events-list">
              {LIVE_EVENTS.map((e) => (
                <div key={e.id} className="dash-event-item-row">
                  <div className="dash-event-icon-circle" style={{ backgroundColor: e.bg }}>
                    <MciIcon name={e.icon} size={18} color={e.color} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="dash-event-item-title">{e.title}</div>
                    <div className="dash-event-item-time">{e.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="dash-view-logs-btn"
              onClick={() =>
                showAlert('System Event Logs', 'Displaying all 4 recent ecosystem events.')
              }
            >
              VIEW ALL LOGS
            </button>
          </div>
        </section>

        {/* BOTTOM FLEET & MAP SECTION */}
        <section className="dash-bottom-row">
          {/* NETWORK HEALTH */}
          <div className="dash-health-card">
            <h2 className="dash-health-title">Network Health</h2>

            <div className="dash-health-row">
              <span className="dash-health-label">Central Hub</span>
              <span className="dash-health-val" style={{ color: '#0D9488' }}>
                STABLE
              </span>
            </div>

            <div className="dash-health-row">
              <span className="dash-health-label">Edge Nodes</span>
              <span className="dash-health-val" style={{ color: '#D97706' }}>
                OPTIMIZING
              </span>
            </div>

            <div className="dash-health-progress-track">
              <div className="dash-health-progress-fill" style={{ width: '70%' }} />
            </div>

            {/* FLEET SUPPORT CARD */}
            <div className="dash-fleet-support-box">
              <div className="dash-support-box-title">Fleet Support</div>
              <p className="dash-support-box-sub">
                Direct line to logistics coordinators currently open for priority nodes.
              </p>
              <button
                type="button"
                className="dash-contact-support-btn"
                onClick={() =>
                  showAlert('Priority Support', 'Connecting to Logistics Command Center...')
                }
              >
                CONTACT SUPPORT
              </button>
            </div>
          </div>

          {/* INTERACTIVE FLEET MAP VIEW */}
          <div className="dash-fleet-map-card">
            <img src={mapImg} alt="Interactive Fleet Map" className="dash-map-image" />
            <div className="dash-map-vehicle-pin" style={{ top: '30%', left: '25%' }}>
              <IoCar size={14} color="#1F2937" />
            </div>
            <div className="dash-map-vehicle-pin" style={{ top: '25%', right: '30%' }}>
              <IoCar size={14} color="#1F2937" />
            </div>
            <div className="dash-map-vehicle-pin" style={{ bottom: '35%', left: '45%' }}>
              <IoCar size={14} color="#1F2937" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
