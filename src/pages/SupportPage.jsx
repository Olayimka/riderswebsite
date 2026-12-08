import React, { useState, useEffect, useCallback } from 'react';
import { IoChatbubblesOutline, IoClose, IoSend, IoCheckmarkDone, IoRefresh } from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { rideApiService } from '../services/rideApiService';
import { useAdmin } from '../context/AdminContext';

const STATUS_TABS = ['ALL', 'OPEN', 'IN PROGRESS', 'RESOLVED'];

export default function SupportPage() {
  const { isAuthenticated, authLoading, showAlert } = useAdmin();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await rideApiService.getAdminSupportTickets();
      const list = res?.data || [];
      if (Array.isArray(list)) {
        setTickets(
          list.map((t) => ({
            id: t._id || t.id,
            ticketCode: t.ticketCode || '#TCK',
            subject: t.subject || 'Support Request',
            submitterName: t.submitterName || 'User',
            role: t.role || 'Rider',
            category: t.category || 'General',
            priority: t.priority || 'MEDIUM',
            status: t.status || 'OPEN',
            description: t.description || '',
            adminResponse: t.adminResponse || '',
            createdAt: t.createdAt,
          }))
        );
      } else {
        setTickets([]);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load support tickets.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      fetchTickets();
    }
  }, [authLoading, isAuthenticated, fetchTickets]);

  const handleUpdateTicket = async (newStatus) => {
    if (!selectedTicket) return;
    if (newStatus === 'IN PROGRESS' && !responseText.trim()) {
      showAlert('Message Required', 'Please enter a response message before sending.');
      return;
    }

    setSaving(true);
    try {
      await rideApiService.updateAdminSupportTicket(selectedTicket.id, {
        status: newStatus,
        adminResponse: responseText.trim() || selectedTicket.adminResponse,
      });

      setTickets((prev) =>
        prev.map((t) =>
          t.id === selectedTicket.id
            ? { ...t, status: newStatus, adminResponse: responseText.trim() || t.adminResponse }
            : t
        )
      );
      setSelectedTicket(null);
      setResponseText('');
      showAlert(
        newStatus === 'RESOLVED' ? 'Ticket Resolved' : 'Response Sent',
        'Ticket updated and user notified.'
      );
    } catch (err) {
      showAlert('Update Error', err?.message || 'Could not update ticket.');
    } finally {
      setSaving(false);
    }
  };

  const filtered = tickets.filter((t) => statusFilter === 'ALL' || t.status === statusFilter);

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Support" />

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
            <div className="admin-breadcrumb-label">SUPPORT OPERATIONS</div>
            <h1 className="admin-page-title">Support Desk</h1>
            <p className="admin-page-sub">Live customer and driver support tickets</p>
          </div>

          <button
            type="button"
            onClick={fetchTickets}
            disabled={loading}
            title="Refresh tickets"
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

        {/* FILTER PILLS */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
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
              Loading support tickets...
            </p>
          </div>
        ) : error ? (
          <div className="admin-card" style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ color: '#DC2626', fontWeight: 700, marginBottom: 12 }}>{error}</p>
            <button
              type="button"
              onClick={fetchTickets}
              className="login-init-btn"
              style={{ maxWidth: 180, margin: '0 auto', height: 40 }}
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <IoChatbubblesOutline size={38} color="#9CA3AF" />
            <h3 style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: '#1F2937' }}>
              No Support Tickets
            </h3>
            <p className="admin-page-sub" style={{ marginTop: 4 }}>
              No support tickets have been submitted in this category yet.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 12,
            }}
          >
            {filtered.map((t) => (
              <button
                key={t.id}
                type="button"
                className="admin-card"
                onClick={() => {
                  setSelectedTicket(t);
                  setResponseText(t.adminResponse || '');
                }}
                style={{
                  padding: 16,
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#8C531B' }}>
                    {t.ticketCode}
                  </span>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 800,
                      backgroundColor:
                        t.status === 'RESOLVED'
                          ? '#DCFCE7'
                          : t.status === 'IN PROGRESS'
                          ? '#FEF3C7'
                          : '#FEE2E2',
                      color:
                        t.status === 'RESOLVED'
                          ? '#15803D'
                          : t.status === 'IN PROGRESS'
                          ? '#B45309'
                          : '#DC2626',
                    }}
                  >
                    {t.status}
                  </span>
                </div>

                <div style={{ fontWeight: 800, fontSize: 15, color: '#1F2937' }}>{t.subject}</div>
                <div
                  style={{
                    fontSize: 13,
                    color: '#6E6663',
                    lineHeight: '18px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {t.description}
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
                    marginTop: 'auto',
                  }}
                >
                  <span>
                    {t.submitterName} • {t.role}
                  </span>
                  {t.createdAt && (
                    <span>
                      {new Date(t.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* RESPONSE MODAL */}
      {selectedTicket && (
        <div
          className="rn-modal-overlay"
          onClick={() => setSelectedTicket(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="rn-modal-card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="rn-modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <h3 className="rn-modal-title" style={{ paddingRight: 12 }}>
                {selectedTicket.ticketCode} — {selectedTicket.subject}
              </h3>
              <button type="button" onClick={() => setSelectedTicket(null)} aria-label="Close modal">
                <IoClose size={22} color="#6E6663" />
              </button>
            </div>

            <p className="rn-modal-sub" style={{ textAlign: 'left', marginBottom: 16 }}>
              {selectedTicket.description}
            </p>

            <div className="rn-modal-form-group">
              <label className="rn-modal-field-label">ADMIN RESPONSE</label>
              <textarea
                rows={4}
                className="rn-modal-text-input"
                style={{ height: 'auto', paddingTop: 10, paddingBottom: 10, resize: 'vertical' }}
                placeholder="Write your reply to the user..."
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleUpdateTicket('IN PROGRESS')}
                style={{
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#F07D3B',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: 13,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <IoSend size={15} />
                <span>Send Reply</span>
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={() => handleUpdateTicket('RESOLVED')}
                style={{
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#0D9488',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: 13,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <IoCheckmarkDone size={17} />
                <span>Mark Resolved</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
