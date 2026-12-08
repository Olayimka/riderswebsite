import React, { useState, useEffect, useCallback } from 'react';
import { IoSettingsOutline, IoCarOutline, IoSaveOutline } from 'react-icons/io5';
import AdminNavDrawer from '../components/AdminNavDrawer';
import { rideApiService } from '../services/rideApiService';
import { useAdmin } from '../context/AdminContext';

const VEHICLE_META = [
  { key: 'bike', label: 'Express Bike' },
  { key: 'keke', label: 'Keke Dispatch' },
  { key: 'van', label: 'Cargo Van' },
  { key: 'truck', label: 'Freight Truck' },
];

const FLEET_META = [
  { key: 'hilux', label: 'Toyota Hilux - Pickup Truck' },
  { key: 'sprinter', label: 'Mercedes Sprinter - Cargo Van' },
  { key: 'mack', label: 'Mack Granite - Heavy Truck' },
];

export default function PricingPage() {
  const { isAuthenticated, authLoading, showAlert } = useAdmin();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [commissionRate, setCommissionRate] = useState('');
  const [vatRate, setVatRate] = useState('');
  const [minimumFare, setMinimumFare] = useState('');
  const [fragileFee, setFragileFee] = useState('');

  const [vehicleRates, setVehicleRates] = useState({
    bike: { base: '', perKm: '' },
    keke: { base: '', perKm: '' },
    van: { base: '', perKm: '' },
    truck: { base: '', perKm: '' },
  });

  const [fleetHireRates, setFleetHireRates] = useState({
    hilux: { dailyRate: '', weeklyRate: '' },
    sprinter: { dailyRate: '', weeklyRate: '' },
    mack: { dailyRate: '', weeklyRate: '' },
  });

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await rideApiService.getAdminSettings();
      const s = res?.data;
      if (s) {
        setCommissionRate(String(s.commissionRatePercent ?? ''));
        setVatRate(String(s.vatRatePercent ?? ''));
        setMinimumFare(String(s.minimumFare ?? ''));
        setFragileFee(String(s.fragileFee ?? ''));

        if (s.vehicleRates) {
          setVehicleRates({
            bike: {
              base: String(s.vehicleRates.bike?.base ?? ''),
              perKm: String(s.vehicleRates.bike?.perKm ?? ''),
            },
            keke: {
              base: String(s.vehicleRates.keke?.base ?? ''),
              perKm: String(s.vehicleRates.keke?.perKm ?? ''),
            },
            van: {
              base: String(s.vehicleRates.van?.base ?? ''),
              perKm: String(s.vehicleRates.van?.perKm ?? ''),
            },
            truck: {
              base: String(s.vehicleRates.truck?.base ?? ''),
              perKm: String(s.vehicleRates.truck?.perKm ?? ''),
            },
          });
        }

        if (s.fleetHireRates) {
          setFleetHireRates({
            hilux: {
              dailyRate: String(s.fleetHireRates.hilux?.dailyRate ?? ''),
              weeklyRate: String(s.fleetHireRates.hilux?.weeklyRate ?? ''),
            },
            sprinter: {
              dailyRate: String(s.fleetHireRates.sprinter?.dailyRate ?? ''),
              weeklyRate: String(s.fleetHireRates.sprinter?.weeklyRate ?? ''),
            },
            mack: {
              dailyRate: String(s.fleetHireRates.mack?.dailyRate ?? ''),
              weeklyRate: String(s.fleetHireRates.mack?.weeklyRate ?? ''),
            },
          });
        }
      }
    } catch (err) {
      showAlert('Load Error', err?.message || 'Unable to load current pricing settings.');
    } finally {
      setLoading(false);
    }
  }, [showAlert]);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      loadSettings();
    }
  }, [authLoading, isAuthenticated, loadSettings]);

  const parseNum = (val, fallback = 0) => {
    const n = Number(String(val).replace(/[^0-9.]/g, ''));
    return Number.isNaN(n) ? fallback : n;
  };

  const handleSavePricing = async (e) => {
    if (e) e.preventDefault();
    const comm = parseNum(commissionRate, -1);
    const vat = parseNum(vatRate, -1);

    if (comm < 0 || comm > 100 || vat < 0 || vat > 100) {
      showAlert('Validation Error', 'Commission and VAT percentages must be between 0 and 100.');
      return;
    }

    setSaving(true);
    try {
      await rideApiService.updateAdminSettings({
        commissionRatePercent: comm,
        vatRatePercent: vat,
        minimumFare: parseNum(minimumFare, 0),
        fragileFee: parseNum(fragileFee, 0),
        vehicleRates: {
          bike: {
            base: parseNum(vehicleRates.bike.base, 0),
            perKm: parseNum(vehicleRates.bike.perKm, 0),
          },
          keke: {
            base: parseNum(vehicleRates.keke.base, 0),
            perKm: parseNum(vehicleRates.keke.perKm, 0),
          },
          van: {
            base: parseNum(vehicleRates.van.base, 0),
            perKm: parseNum(vehicleRates.van.perKm, 0),
          },
          truck: {
            base: parseNum(vehicleRates.truck.base, 0),
            perKm: parseNum(vehicleRates.truck.perKm, 0),
          },
        },
        fleetHireRates: {
          hilux: {
            dailyRate: parseNum(fleetHireRates.hilux.dailyRate, 0),
            weeklyRate: parseNum(fleetHireRates.hilux.weeklyRate, 0),
          },
          sprinter: {
            dailyRate: parseNum(fleetHireRates.sprinter.dailyRate, 0),
            weeklyRate: parseNum(fleetHireRates.sprinter.weeklyRate, 0),
          },
          mack: {
            dailyRate: parseNum(fleetHireRates.mack.dailyRate, 0),
            weeklyRate: parseNum(fleetHireRates.mack.weeklyRate, 0),
          },
        },
      });

      showAlert(
        'Pricing Updated',
        'Live ride fares and corporate fleet rates have been saved to the backend.'
      );
    } catch (err) {
      showAlert('Save Failed', err?.message || 'Could not update platform pricing.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page-shell">
      <AdminNavDrawer activeRoute="Pricing & Rates" />

      <main className="admin-container">
        <div>
          <div className="admin-breadcrumb-label">TARIFF CONFIGURATION</div>
          <h1 className="admin-page-title">Pricing &amp; Tariffs</h1>
          <p className="admin-page-sub">
            Changes apply immediately to all new ride estimations, package dispatches, and corporate fleet hire quotes.
          </p>
        </div>

        {loading ? (
          <div className="admin-card" style={{ padding: 48, textAlign: 'center' }}>
            <span className="rn-spinner" style={{ borderTopColor: '#F07D3B', borderColor: '#F3ECE9' }} />
            <p className="admin-page-sub" style={{ marginTop: 12 }}>
              Loading live pricing from server...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSavePricing} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* SECTION 1: PLATFORM FEES & SURCHARGES */}
            <section className="admin-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <IoSettingsOutline size={18} color="#F07D3B" />
                <h2 className="admin-card-title">Platform Fees &amp; Surcharges</h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 14,
                }}
              >
                <div className="rn-modal-form-group" style={{ marginBottom: 0 }}>
                  <label className="rn-modal-field-label">COMMISSION (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="rn-modal-text-input"
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(e.target.value)}
                  />
                </div>

                <div className="rn-modal-form-group" style={{ marginBottom: 0 }}>
                  <label className="rn-modal-field-label">VAT RATE (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="rn-modal-text-input"
                    value={vatRate}
                    onChange={(e) => setVatRate(e.target.value)}
                  />
                </div>

                <div className="rn-modal-form-group" style={{ marginBottom: 0 }}>
                  <label className="rn-modal-field-label">MINIMUM FARE (₦)</label>
                  <input
                    type="number"
                    className="rn-modal-text-input"
                    value={minimumFare}
                    onChange={(e) => setMinimumFare(e.target.value)}
                  />
                </div>

                <div className="rn-modal-form-group" style={{ marginBottom: 0 }}>
                  <label className="rn-modal-field-label">FRAGILE PACKAGE FEE (₦)</label>
                  <input
                    type="number"
                    className="rn-modal-text-input"
                    value={fragileFee}
                    onChange={(e) => setFragileFee(e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* SECTION 2: RIDE & PACKAGE VEHICLE RATES */}
            <section className="admin-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <IoCarOutline size={18} color="#F07D3B" />
                <h2 className="admin-card-title">Ride &amp; Package Vehicle Rates</h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: 14,
                }}
              >
                {VEHICLE_META.map((v) => (
                  <div
                    key={v.key}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: '#FAF7F5',
                      border: '1px solid #EFEAE7',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: 14, color: '#1F2937', marginBottom: 10 }}>
                      {v.label}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <label className="rn-modal-field-label">BASE FARE (₦)</label>
                        <input
                          type="number"
                          className="rn-modal-text-input"
                          value={vehicleRates[v.key].base}
                          onChange={(e) =>
                            setVehicleRates((prev) => ({
                              ...prev,
                              [v.key]: { ...prev[v.key], base: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="rn-modal-field-label">PER KM (₦)</label>
                        <input
                          type="number"
                          className="rn-modal-text-input"
                          value={vehicleRates[v.key].perKm}
                          onChange={(e) =>
                            setVehicleRates((prev) => ({
                              ...prev,
                              [v.key]: { ...prev[v.key], perKm: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 3: CORPORATE FLEET HIRE RATES */}
            <section className="admin-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <IoCarOutline size={18} color="#F07D3B" />
                <h2 className="admin-card-title">Corporate Fleet Hire Rates</h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: 14,
                }}
              >
                {FLEET_META.map((f) => (
                  <div
                    key={f.key}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: '#FAF7F5',
                      border: '1px solid #EFEAE7',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: 14, color: '#1F2937', marginBottom: 10 }}>
                      {f.label}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div>
                        <label className="rn-modal-field-label">DAILY RATE (₦)</label>
                        <input
                          type="number"
                          className="rn-modal-text-input"
                          value={fleetHireRates[f.key].dailyRate}
                          onChange={(e) =>
                            setFleetHireRates((prev) => ({
                              ...prev,
                              [f.key]: { ...prev[f.key], dailyRate: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className="rn-modal-field-label">WEEKLY RATE (₦)</label>
                        <input
                          type="number"
                          className="rn-modal-text-input"
                          value={fleetHireRates[f.key].weeklyRate}
                          onChange={(e) =>
                            setFleetHireRates((prev) => ({
                              ...prev,
                              [f.key]: { ...prev[f.key], weeklyRate: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div>
              <button
                type="submit"
                className="login-init-btn"
                disabled={saving}
                style={{ maxWidth: 280 }}
              >
                {saving ? (
                  <span className="rn-spinner" />
                ) : (
                  <span className="login-init-btn-content">
                    <IoSaveOutline size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                    <span>SAVE PRICING SETTINGS</span>
                  </span>
                )}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
