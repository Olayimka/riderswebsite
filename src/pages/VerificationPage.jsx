import React, { useState, useEffect, useCallback } from 'react';
import {
  IoShieldCheckmarkOutline,
  IoChevronForward,
  IoClose,
  IoCheckmarkCircle,
  IoCloseCircle,
  IoRefresh,
} from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { rideApiService } from '../services/rideApiService';
import { useAdmin } from '../context/AdminContext';

const STATUS_TABS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

export default function VerificationPage() {
  const { isAuthenticated, authLoading, showAlert } = useAdmin();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedApp, setSelectedApp] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await rideApiService.getAdminDriverApplications();
      const list = res?.data || [];
      if (Array.isArray(list)) {
        setApplications(
          list.map((d) => {
            const docs = [];
            if (d.licenseDocumentUrl) docs.push({ label: "Driver's License", url: d.licenseDocumentUrl });
            if (d.vehicleRegDocUrl) docs.push({ label: 'Vehicle Registration', url: d.vehicleRegDocUrl });
            if (d.insuranceDocUrl) docs.push({ label: 'Insurance Document', url: d.insuranceDocUrl });
            if (d.proofOfAddressDocUrl) docs.push({ label: 'Proof of Address', url: d.proofOfAddressDocUrl });

            return {
              id: d._id || d.id,
              username: d.username || 'Fleet Driver',
              email: d.email || '',
              phone: d.phone || '',
              vehicleRegNumber: d.vehicleRegNumber || '',
              status:
                d.verificationStatus === 'approved'
                  ? 'APPROVED'
                  : d.verificationStatus === 'rejected'
                  ? 'REJECTED'
                  : 'PENDING',
              dateSubmitted: new Date(d.updatedAt || d.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }),
              documents: docs,
            };
          })
        );
      } else {
        setApplications([]);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load driver verification applications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      fetchApplications();
    }
  }, [authLoading, isAuthenticated, fetchApplications]);

  const handleDecision = async (driverId, status) => {
    setProcessingId(driverId);
    try {
      await rideApiService.verifyDriver(driverId, status);
      setApplications((prev) =>
        prev.map((a) =>
          a.id === driverId ? { ...a, status: status === 'approved' ? 'APPROVED' : 'REJECTED' } : a
        )
      );
      setSelectedApp(null);
      showAlert(
        status === 'approved' ? 'Driver Approved' : 'Application Rejected',
        `Driver status updated to ${status} and notification dispatched.`
      );
    } catch (err) {
      showAlert('Update Failed', err?.message || 'Could not update verification status.');
    } finally {
      setProcessingId(null);
    }
  };

  const filtered = applications.filter((a) => statusFilter === 'ALL' || a.status === statusFilter);

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Verification" />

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
            <div className="admin-breadcrumb-label">COMPLIANCE &amp; ONBOARDING</div>
            <h1 className="admin-page-title">Driver Verification Queue</h1>
            <p className="admin-page-sub">Review submitted documents and approve fleet drivers</p>
          </div>

          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            title="Refresh applications"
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

        {/* FILTER TABS */}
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
              Loading submitted driver applications...
            </p>
          </div>
        ) : error ? (
          <div className="admin-card" style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ color: '#DC2626', fontWeight: 700, marginBottom: 12 }}>{error}</p>
            <button
              type="button"
              onClick={fetchApplications}
              className="login-init-btn"
              style={{ maxWidth: 180, margin: '0 auto', height: 40 }}
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <IoShieldCheckmarkOutline size={38} color="#9CA3AF" />
            <h3 style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: '#1F2937' }}>
              No Verification Applications
            </h3>
            <p className="admin-page-sub" style={{ marginTop: 4 }}>
              No driver applications found in this category yet.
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
            {filtered.map((app) => (
              <button
                key={app.id}
                type="button"
                className="admin-card"
                onClick={() => setSelectedApp(app)}
                style={{
                  padding: 16,
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 16, color: '#1F2937' }}>{app.username}</div>
                    <div style={{ fontSize: 12, color: '#6E6663', marginTop: 2 }}>{app.email}</div>
                    <div style={{ fontSize: 12, color: '#8C531B', marginTop: 4 }}>
                      {app.documents.length} document(s) • Submitted {app.dateSubmitted}
                    </div>
                  </div>

                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 800,
                      backgroundColor:
                        app.status === 'APPROVED'
                          ? '#DCFCE7'
                          : app.status === 'REJECTED'
                          ? '#FEE2E2'
                          : '#FEF3C7',
                      color:
                        app.status === 'APPROVED'
                          ? '#15803D'
                          : app.status === 'REJECTED'
                          ? '#DC2626'
                          : '#B45309',
                    }}
                  >
                    {app.status}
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
                    fontWeight: 700,
                    color: '#F07D3B',
                  }}
                >
                  <span>Click to inspect uploaded documents</span>
                  <IoChevronForward size={16} color="#F07D3B" />
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* DOCUMENT INSPECTION & APPROVAL MODAL */}
      {selectedApp && (
        <div
          className="rn-modal-overlay"
          onClick={() => setSelectedApp(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="rn-modal-card"
            style={{ maxWidth: 560, maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rn-modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <h3 className="rn-modal-title">{selectedApp.username}</h3>
                <p className="rn-modal-sub" style={{ marginBottom: 0 }}>
                  {selectedApp.email}
                  {selectedApp.vehicleRegNumber ? ` • Reg: ${selectedApp.vehicleRegNumber}` : ''}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} aria-label="Close modal">
                <IoClose size={22} color="#6E6663" />
              </button>
            </div>

            <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 14, paddingRight: 4 }}>
              {selectedApp.documents.length === 0 ? (
                <p className="admin-page-sub" style={{ padding: '20px 0', textAlign: 'center' }}>
                  No document URLs attached.
                </p>
              ) : (
                selectedApp.documents.map((doc) => (
                  <div
                    key={doc.label}
                    style={{
                      border: '1px solid #EFEAE7',
                      borderRadius: 12,
                      padding: 10,
                      backgroundColor: '#FAF7F5',
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#1F2937', marginBottom: 8 }}>
                      {doc.label}
                    </div>
                    <img
                      src={doc.url}
                      alt={doc.label}
                      style={{
                        width: '100%',
                        maxHeight: 240,
                        objectFit: 'contain',
                        borderRadius: 8,
                        backgroundColor: '#FFFFFF',
                      }}
                    />
                  </div>
                ))
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
              <button
                type="button"
                disabled={processingId === selectedApp.id}
                onClick={() => handleDecision(selectedApp.id, 'rejected')}
                style={{
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#FEE2E2',
                  color: '#DC2626',
                  fontWeight: 800,
                  fontSize: 13,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <IoCloseCircle size={18} />
                <span>Reject</span>
              </button>

              <button
                type="button"
                disabled={processingId === selectedApp.id}
                onClick={() => handleDecision(selectedApp.id, 'approved')}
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
                <IoCheckmarkCircle size={18} />
                <span>Approve Driver</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
