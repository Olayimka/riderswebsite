import React, { useState } from 'react';
import {
  IoChevronDown,
  IoCalendarOutline,
  IoSearchOutline,
  IoChevronBack,
  IoChevronForward,
  IoDocumentTextOutline,
  IoCheckmarkCircle,
  IoCloseCircle,
} from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { MciIcon } from '../components/Icons';
import { useAdmin } from '../context/AdminContext';
import driverAvatar from '../assets/driver_avatar.svg';

const INITIAL_REQUESTS = [
  {
    id: 'v-1',
    entityName: 'Marcus Thorne',
    entityId: '#DR-882190',
    type: 'DRIVER',
    dateSubmitted: 'Oct 24, 2023',
    docs: ['card-account-details-outline', 'car-outline', 'shield-outline'],
    status: 'PENDING REVIEW',
  },
  {
    id: 'v-2',
    entityName: 'Helix Logistics Ltd.',
    entityId: '#BZ-440212',
    type: 'BUSINESS',
    dateSubmitted: 'Oct 23, 2023',
    docs: ['office-building-outline', 'file-document-outline'],
    status: 'APPROVED',
  },
  {
    id: 'v-3',
    entityName: 'Elena Rodriguez',
    entityId: '#IN-119283',
    type: 'INDIVIDUAL',
    dateSubmitted: 'Oct 21, 2023',
    docs: ['account-outline'],
    status: 'REJECTED',
  },
  {
    id: 'v-4',
    entityName: 'SwiftMove Fleets',
    entityId: '#BZ-992831',
    type: 'BUSINESS',
    dateSubmitted: 'Oct 20, 2023',
    docs: ['shield-check-outline', 'lock-outline'],
    status: 'PENDING REVIEW',
  },
];

export default function VerificationPage() {
  const { showAlert } = useAdmin();

  const [activeTypeTab, setActiveTypeTab] = useState('All Requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All States');
  const [selectedItem, setSelectedItem] = useState(null);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const handleApprove = (id) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'APPROVED' } : r)));
    setSelectedItem(null);
    showAlert(
      'Verification Approved',
      'Identity entity verified and granted active ecosystem access.'
    );
  };

  const handleReject = (id) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'REJECTED' } : r)));
    setSelectedItem(null);
    showAlert(
      'Verification Rejected',
      'Request rejected. Clarification notification sent to applicant.'
    );
  };

  const filteredRequests = requests.filter((r) => {
    if (activeTypeTab === 'Drivers' && r.type !== 'DRIVER') return false;
    if (activeTypeTab === 'Businesses' && r.type !== 'BUSINESS') return false;
    if (activeTypeTab === 'Individuals' && r.type !== 'INDIVIDUAL') return false;
    if (statusFilter !== 'All States' && r.status !== statusFilter) return false;
    if (
      searchQuery &&
      !r.entityName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !r.entityId.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Verification" />

      <main className="admin-container">
        {/* PAGE HEADER & SYSTEM STATUS BANNER */}
        <section className="verif-header-card">
          <div className="verif-system-status-pill">
            <span className="verif-brown-pulse-dot" />
            <span className="verif-system-status-text">SYSTEM STATUS: OPERATIONAL</span>
          </div>

          <h1 className="admin-page-title">Verification Requests</h1>
          <p className="admin-page-sub">
            Manage and validate entity identities across the Logistics Pulse network. Accuracy
            ensures system integrity.
          </p>
        </section>

        {/* CATEGORY TABS ROW */}
        <div className="verif-type-tabs-row">
          {['All Requests', 'Drivers', 'Businesses', 'Individuals'].map((tab) => {
            const isSel = activeTypeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                className={`verif-type-tab-pill ${isSel ? 'active' : ''}`}
                onClick={() => setActiveTypeTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* SEARCH AND CONTROL BAR */}
        <section className="rn-search-filter-card">
          <div className="rn-search-filter-grid">
            <button
              type="button"
              className="rn-filter-dropdown"
              onClick={() =>
                showAlert('Filter Status', 'Select status filter:', [
                  { text: 'All States', onPress: () => setStatusFilter('All States') },
                  { text: 'PENDING REVIEW', onPress: () => setStatusFilter('PENDING REVIEW') },
                  { text: 'APPROVED', onPress: () => setStatusFilter('APPROVED') },
                  { text: 'REJECTED', onPress: () => setStatusFilter('REJECTED') },
                ])
              }
            >
              <span className="rn-dropdown-value-text">Status: {statusFilter}</span>
              <IoChevronDown size={14} color="#6E6663" />
            </button>

            <button
              type="button"
              className="rn-filter-dropdown"
              onClick={() => showAlert('Sort Order', 'Sorted by Newest First.')}
            >
              <span className="rn-dropdown-value-text">Date: Newest First</span>
              <IoCalendarOutline size={14} color="#6E6663" />
            </button>

            <div className="rn-search-box-wrapper">
              <IoSearchOutline size={16} color="#9CA3AF" style={{ marginRight: 8, flexShrink: 0 }} />
              <input
                type="text"
                className="rn-search-input"
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* VERIFICATION REQUESTS LIST / TABLE */}
        <section className="rn-table-card">
          <div className="rn-table-header-row verif-table-grid">
            <span className="rn-th-text verif-th">ENTITY NAME</span>
            <span className="rn-th-text verif-th">TYPE</span>
            <span className="rn-th-text verif-th">DATE SUBMITTED</span>
            <span className="rn-th-text verif-th">DOCUMENTS</span>
            <span className="rn-th-text verif-th">STATUS</span>
            <span className="rn-th-text verif-th" style={{ textAlign: 'right' }}>
              ACTIONS
            </span>
          </div>

          {filteredRequests.map((r) => {
            const stClass =
              r.status === 'APPROVED'
                ? 'approved'
                : r.status === 'PENDING REVIEW'
                ? 'pending'
                : 'rejected';

            return (
              <div key={r.id} className="rn-table-row verif-table-grid">
                {/* ENTITY NAME & ID */}
                <div className="verif-entity-col">
                  <img src={driverAvatar} alt={r.entityName} className="verif-entity-avatar" />
                  <div style={{ minWidth: 0 }}>
                    <div className="verif-entity-name">{r.entityName}</div>
                    <div className="verif-entity-id">ID: {r.entityId}</div>
                  </div>
                </div>

                {/* TYPE */}
                <div className="rn-cell-with-label" data-label="TYPE">
                  <span className="verif-type-pill">{r.type}</span>
                </div>

                {/* DATE SUBMITTED */}
                <div className="rn-cell-with-label" data-label="SUBMITTED">
                  <span className="verif-date-text">{r.dateSubmitted}</span>
                </div>

                {/* DOCUMENTS */}
                <div className="rn-cell-with-label" data-label="DOCUMENTS">
                  <div className="verif-doc-icons-row">
                    {r.docs.map((iconName, idx) => (
                      <span key={idx} className="verif-doc-icon-box">
                        <MciIcon name={iconName} size={14} color="#524945" />
                      </span>
                    ))}
                  </div>
                </div>

                {/* STATUS */}
                <div className="rn-cell-with-label" data-label="STATUS">
                  <span className={`verif-status-badge ${stClass}`}>
                    <span className={`verif-status-dot ${stClass}`} />
                    <span>{r.status}</span>
                  </span>
                </div>

                {/* ACTIONS */}
                <div className="verif-actions-col">
                  <button
                    type="button"
                    className="verif-view-details-btn"
                    onClick={() => setSelectedItem(r)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* PAGINATION */}
        <div className="rn-pagination-row">
          <span className="rn-showing-text">Showing 1-4 of 24 requests</span>
          <div className="rn-pages-row">
            <button type="button" className="rn-page-btn" aria-label="Previous page">
              <IoChevronBack size={16} color="#6E6663" />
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
            <button type="button" className="rn-page-btn" aria-label="Next page">
              <IoChevronForward size={16} color="#6E6663" />
            </button>
          </div>
        </div>

        {/* ANALYTICS SUMMARY CARDS AT BOTTOM */}
        <section className="verif-analytics-grid">
          <div className="verif-analytics-card">
            <div className="verif-analytics-label">PENDING VOLUME</div>
            <div className="verif-analytics-val-row">
              <span className="verif-analytics-val">12</span>
              <span className="verif-analytics-sub" style={{ color: '#D97706' }}>
                +4 from yesterday
              </span>
            </div>
          </div>

          <div className="verif-analytics-card">
            <div className="verif-analytics-label">AVG. RESPONSE TIME</div>
            <div className="verif-analytics-val-row">
              <span className="verif-analytics-val">4.2h</span>
              <span className="verif-analytics-sub" style={{ color: '#16A34A' }}>
                -12% improvement
              </span>
            </div>
          </div>

          <div className="verif-analytics-card">
            <div className="verif-analytics-label">REJECTION RATE</div>
            <div className="verif-analytics-val-row">
              <span className="verif-analytics-val">8.5%</span>
              <span className="verif-analytics-sub" style={{ color: '#6E6663' }}>
                Within SLA targets
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* VERIFICATION REVIEW INSPECTION MODAL */}
      {selectedItem && (
        <div
          className="rn-modal-overlay"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="rn-modal-card"
            style={{ maxWidth: 440, borderRadius: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rn-modal-handle" />
            <h3 className="rn-modal-title" style={{ fontSize: 20 }}>
              Verification Document Review
            </h3>
            <p className="rn-modal-sub">
              Inspecting credentials for {selectedItem.entityName} ({selectedItem.entityId}).
            </p>

            {/* DOCUMENT PREVIEW BOX */}
            <div className="verif-doc-preview-card">
              <div className="verif-preview-header-row">
                <IoDocumentTextOutline size={20} color="#F07D3B" />
                <span className="verif-preview-doc-title">Driver License &amp; Vehicle Docs</span>
              </div>
              <div className="verif-preview-doc-sub">
                Submitted Oct 24, 2023 • Verified via National Database
              </div>
              <div className="verif-doc-image-placeholder">
                <MciIcon name="card-account-details" size={40} color="#8C531B" />
                <span className="verif-placeholder-doc-text">
                  OFFICIAL IDENTITY DOCUMENT PREVIEW
                </span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="verif-modal-actions">
              <button
                type="button"
                className="verif-approve-modal-btn"
                onClick={() => handleApprove(selectedItem.id)}
              >
                <IoCheckmarkCircle size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <span>Approve Verification</span>
              </button>

              <button
                type="button"
                className="verif-reject-modal-btn"
                onClick={() => handleReject(selectedItem.id)}
              >
                <IoCloseCircle size={18} color="#EF4444" style={{ marginRight: 6 }} />
                <span>Reject Request</span>
              </button>
            </div>

            <button
              type="button"
              className="rn-cancel-modal-btn"
              onClick={() => setSelectedItem(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
