import React, { useState } from 'react';
import {
  IoChevronDown,
  IoSearchOutline,
  IoChevronBack,
  IoChevronForward,
  IoSend,
  IoCheckmarkDone,
} from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { useAdmin } from '../context/AdminContext';

const INITIAL_TICKETS = [
  {
    id: 't-1',
    ticketId: '#TCK-9901',
    subject: 'Vehicle Breakdown on Route 4',
    submitter: 'David Okon',
    role: 'Driver',
    category: 'Vehicle Breakdown',
    priority: 'URGENT',
    status: 'OPEN',
    time: '12m ago',
    description:
      'Vehicle tire blowout near Expressway Toll Gate. Need emergency tow truck assistance and passenger reassignment.',
  },
  {
    id: 't-2',
    ticketId: '#TCK-9884',
    subject: 'Incorrect Fare Calculation',
    submitter: 'Grace Mensah',
    role: 'Rider',
    category: 'Rider Issue',
    priority: 'MEDIUM',
    status: 'IN PROGRESS',
    time: '45m ago',
    description:
      'Charged ₦8,500 instead of estimated ₦5,200 due to detour route during peak rain volume.',
  },
  {
    id: 't-3',
    ticketId: '#TCK-9850',
    subject: 'Payout Delay to Access Bank',
    submitter: 'Samuel Driver',
    role: 'Driver',
    category: 'Driver Payment',
    priority: 'HIGH',
    status: 'OPEN',
    time: '2h ago',
    description:
      'Withdrawal of ₦145,000 processed 6 hours ago but not yet credited to Access Bank account.',
  },
  {
    id: 't-4',
    ticketId: '#TCK-9812',
    subject: 'GPS Location Drift in Zone B',
    submitter: 'SwiftMove Fleets',
    role: 'Business',
    category: 'System Bug',
    priority: 'LOW',
    status: 'RESOLVED',
    time: '1d ago',
    description:
      'Fleet map tracking pins experienced intermittent 5-minute latency in industrial zone B.',
  },
];

export default function SupportPage() {
  const { showAlert } = useAdmin();

  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const handleSendResponse = () => {
    if (!responseText.trim()) {
      showAlert('Validation Error', 'Please enter a response message.');
      return;
    }

    if (selectedTicket) {
      setTickets((prev) =>
        prev.map((t) => (t.id === selectedTicket.id ? { ...t, status: 'IN PROGRESS' } : t))
      );
    }

    setSelectedTicket(null);
    setResponseText('');
    showAlert(
      'Response Dispatched',
      'Support response sent to submitter and logged in ticket timeline.'
    );
  };

  const handleResolveTicket = (id) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'RESOLVED' } : t)));
    setSelectedTicket(null);
    showAlert('Ticket Resolved', 'Support ticket marked as RESOLVED and closed.');
  };

  const filteredTickets = tickets.filter((t) => {
    if (categoryFilter !== 'All Categories' && t.category !== categoryFilter) return false;
    if (statusFilter !== 'All Statuses' && t.status !== statusFilter) return false;
    if (
      searchQuery &&
      !t.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !t.subject.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !t.submitter.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Support" />

      <main className="admin-container">
        {/* PAGE HEADER */}
        <section className="support-header-card">
          <div className="admin-breadcrumb-label">ADMINISTRATION</div>
          <h1 className="admin-page-title">Support &amp; Command Desk</h1>
          <p className="admin-page-sub">
            Manage customer tickets, prioritize high-urgency logistics incidents, and dispatch help
            coordinators across all network nodes.
          </p>
        </section>

        {/* METRICS ROW */}
        <section className="support-metrics-grid">
          <div className="support-metric-card">
            <div className="support-metric-label">OPEN TICKETS</div>
            <div className="support-metric-val-row">
              <span className="support-metric-val">24</span>
              <span className="support-metric-sub" style={{ color: '#DC2626' }}>
                +3 urgent
              </span>
            </div>
          </div>

          <div className="support-metric-card">
            <div className="support-metric-label">AVG RESPONSE</div>
            <div className="support-metric-val-row">
              <span className="support-metric-val">18m</span>
              <span className="support-metric-sub" style={{ color: '#16A34A' }}>
                -4m faster
              </span>
            </div>
          </div>

          <div className="support-metric-card">
            <div className="support-metric-label">CSAT SCORE</div>
            <div className="support-metric-val-row">
              <span className="support-metric-val">98.2%</span>
              <span className="support-metric-sub" style={{ color: '#8C531B' }}>
                Target: 95%
              </span>
            </div>
          </div>
        </section>

        {/* SEARCH & FILTER CONTROLS */}
        <section className="rn-search-filter-card">
          <div className="rn-search-filter-grid">
            <button
              type="button"
              className="rn-filter-dropdown"
              onClick={() =>
                showAlert('Filter Category', 'Select category:', [
                  { text: 'All Categories', onPress: () => setCategoryFilter('All Categories') },
                  { text: 'Rider Issue', onPress: () => setCategoryFilter('Rider Issue') },
                  { text: 'Driver Payment', onPress: () => setCategoryFilter('Driver Payment') },
                  {
                    text: 'Vehicle Breakdown',
                    onPress: () => setCategoryFilter('Vehicle Breakdown'),
                  },
                  { text: 'System Bug', onPress: () => setCategoryFilter('System Bug') },
                ])
              }
            >
              <span className="rn-dropdown-value-text">Category: {categoryFilter}</span>
              <IoChevronDown size={14} color="#6E6663" />
            </button>

            <button
              type="button"
              className="rn-filter-dropdown"
              onClick={() =>
                showAlert('Filter Status', 'Select status:', [
                  { text: 'All Statuses', onPress: () => setStatusFilter('All Statuses') },
                  { text: 'OPEN', onPress: () => setStatusFilter('OPEN') },
                  { text: 'IN PROGRESS', onPress: () => setStatusFilter('IN PROGRESS') },
                  { text: 'RESOLVED', onPress: () => setStatusFilter('RESOLVED') },
                ])
              }
            >
              <span className="rn-dropdown-value-text">Status: {statusFilter}</span>
              <IoChevronDown size={14} color="#6E6663" />
            </button>

            <div className="rn-search-box-wrapper">
              <IoSearchOutline size={16} color="#9CA3AF" style={{ marginRight: 8, flexShrink: 0 }} />
              <input
                type="text"
                className="rn-search-input"
                placeholder="Search ticket ID or subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* TICKETS TABLE / LIST */}
        <section className="rn-table-card">
          <div className="rn-table-header-row support-table-grid">
            <span className="rn-th-text">TICKET ID</span>
            <span className="rn-th-text">SUBJECT / INCIDENT</span>
            <span className="rn-th-text">SUBMITTER</span>
            <span className="rn-th-text">PRIORITY</span>
            <span className="rn-th-text">STATUS</span>
            <span className="rn-th-text" style={{ textAlign: 'right' }}>
              ACTION
            </span>
          </div>

          {filteredTickets.map((t) => {
            const pClass =
              t.priority === 'URGENT'
                ? 'urgent'
                : t.priority === 'HIGH'
                ? 'high'
                : t.priority === 'MEDIUM'
                ? 'medium'
                : 'low';

            const stClass =
              t.status === 'RESOLVED'
                ? 'resolved'
                : t.status === 'IN PROGRESS'
                ? 'inprogress'
                : 'open';

            return (
              <div key={t.id} className="rn-table-row support-table-grid">
                {/* ID & TIME */}
                <div className="support-id-col">
                  <div className="support-ticket-id">{t.ticketId}</div>
                  <div className="support-time-text">{t.time}</div>
                </div>

                {/* SUBJECT & CATEGORY */}
                <div className="support-subject-col">
                  <div className="support-subject-text">{t.subject}</div>
                  <div className="support-category-sub">{t.category}</div>
                </div>

                {/* SUBMITTER */}
                <div className="rn-cell-with-label" data-label="SUBMITTER">
                  <div>
                    <div className="support-submitter-name">{t.submitter}</div>
                    <div className="support-submitter-role">{t.role}</div>
                  </div>
                </div>

                {/* PRIORITY */}
                <div className="rn-cell-with-label" data-label="PRIORITY">
                  <span className={`support-priority-badge ${pClass}`}>{t.priority}</span>
                </div>

                {/* STATUS */}
                <div className="rn-cell-with-label" data-label="STATUS">
                  <span className={`support-status-badge ${stClass}`}>{t.status}</span>
                </div>

                {/* ACTION */}
                <div className="support-action-col">
                  <button
                    type="button"
                    className="support-respond-btn"
                    onClick={() => setSelectedTicket(t)}
                  >
                    Respond
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* PAGINATION */}
        <div className="rn-pagination-row">
          <span className="rn-showing-text">Showing {filteredTickets.length} of 24 tickets</span>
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
            <button type="button" className="rn-page-btn" aria-label="Next page">
              <IoChevronForward size={14} color="#6E6663" />
            </button>
          </div>
        </div>
      </main>

      {/* TICKET RESPONSE MODAL */}
      {selectedTicket && (
        <div
          className="rn-modal-overlay"
          onClick={() => setSelectedTicket(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="rn-modal-card"
            style={{ maxWidth: 440 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rn-modal-handle" />
            <h3 className="rn-modal-title">Respond to {selectedTicket.ticketId}</h3>
            <p className="rn-modal-sub">
              {selectedTicket.subject} ({selectedTicket.submitter} • {selectedTicket.role})
            </p>

            <div className="support-desc-box">
              <div className="support-desc-header">Issue Description:</div>
              <div className="support-desc-body">{selectedTicket.description}</div>
            </div>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">Coordinator Support Reply</label>
              <textarea
                className="support-modal-textarea"
                placeholder="Type official support response..."
                rows={4}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
              />
            </div>

            <div className="support-modal-actions">
              <button
                type="button"
                className="support-send-response-btn"
                onClick={handleSendResponse}
              >
                <IoSend size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
                <span>Dispatch Support Reply</span>
              </button>

              {selectedTicket.status !== 'RESOLVED' && (
                <button
                  type="button"
                  className="support-resolve-modal-btn"
                  onClick={() => handleResolveTicket(selectedTicket.id)}
                >
                  <IoCheckmarkDone size={16} color="#16A34A" style={{ marginRight: 6 }} />
                  <span>Mark as Resolved</span>
                </button>
              )}
            </div>

            <button
              type="button"
              className="rn-cancel-modal-btn"
              onClick={() => setSelectedTicket(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
