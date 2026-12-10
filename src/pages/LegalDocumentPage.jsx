import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IoShieldCheckmarkOutline,
  IoDocumentTextOutline,
  IoLockClosedOutline,
  IoCopyOutline,
  IoCheckmarkOutline,
  IoPrintOutline,
  IoTrashOutline,
  IoMailOutline,
  IoSearchOutline,
  IoArrowForward,
  IoCloseOutline,
} from 'react-icons/io5';
import { MciIcon } from '../components/Icons';
import {
  COMPANY_INFO,
  LEGAL_TABS,
  LEGAL_DOCUMENTS,
  DATA_SAFETY_ROWS,
  COOKIE_TABLE_ROWS,
  DATA_SAFETY_CHECKLIST,
} from '../data/legalDocuments';

const TAB_ICONS = {
  privacy: IoLockClosedOutline,
  terms: IoDocumentTextOutline,
  cookies: IoShieldCheckmarkOutline,
  'data-safety': IoShieldCheckmarkOutline,
};

const CHECKLIST_STORAGE_KEY = 'riders_data_safety_checklist_v1';

export default function LegalDocumentPage({ docKey = 'privacy' }) {
  const navigate = useNavigate();
  const doc = LEGAL_DOCUMENTS[docKey] || LEGAL_DOCUMENTS.privacy;

  const [activeSectionId, setActiveSectionId] = useState(doc.sections[0]?.id || '');
  const [copiedLink, setCopiedLink] = useState(false);

  // Data Safety table filter state
  const [tableSearch, setTableSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Persistent checklist state for Data Safety open items
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Account / Data Deletion modal state
  const [showDeletionModal, setShowDeletionModal] = useState(false);
  const [delName, setDelName] = useState('');
  const [delEmail, setDelEmail] = useState('');
  const [delRole, setDelRole] = useState('Driver / Rider');
  const [delNotes, setDelNotes] = useState('');
  const [delSubmitted, setDelSubmitted] = useState(false);

  useEffect(() => {
    setActiveSectionId(doc.sections[0]?.id || '');
    setTableSearch('');
    setSelectedCategory('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [docKey, doc.sections]);

  useEffect(() => {
    document.title = `${doc.title} | Riders App`;
  }, [doc.title]);

  useEffect(() => {
    const handleScroll = () => {
      const offset = 130;
      let current = doc.sections[0]?.id || '';
      for (const sec of doc.sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc.sections]);

  const scrollToSection = (id) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleToggleChecklist = (id) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(DATA_SAFETY_ROWS.map((r) => r.category)))],
    []
  );

  const filteredDataSafetyRows = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return DATA_SAFETY_ROWS.filter((row) => {
      const catMatch = selectedCategory === 'All' || row.category === selectedCategory;
      const searchMatch =
        !q ||
        row.category.toLowerCase().includes(q) ||
        row.dataType.toLowerCase().includes(q) ||
        row.collected.toLowerCase().includes(q) ||
        row.shared.toLowerCase().includes(q) ||
        row.purpose.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [tableSearch, selectedCategory]);

  const handleDeletionSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Account & Data Deletion Request — ${COMPANY_INFO.appName} (${COMPANY_INFO.packageId})`
    );
    const body = encodeURIComponent(
      `Hello RFH Nigeria Privacy Team,\n\nI am requesting deletion of my Riders App account and associated personal data.\n\nFull Name: ${delName}\nAccount Email: ${delEmail}\nAccount Role: ${delRole}\nAdditional Details: ${delNotes || 'N/A'}\n\nThank you.`
    );
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    setDelSubmitted(true);
  };

  const renderBlock = (block, idx) => {
    if (block.type === 'p') {
      return (
        <p key={idx} className="legal-paragraph">
          {block.text}
        </p>
      );
    }

    if (block.type === 'h4') {
      return (
        <h4 key={idx} className="legal-subheading">
          {block.text}
        </h4>
      );
    }

    if (block.type === 'ul') {
      return (
        <ul key={idx} className="legal-list">
          {block.items.map((item, i) => (
            <li key={i} className="legal-list-item">
              {typeof item === 'string' ? (
                item
              ) : (
                <>
                  <strong>{item.lead}</strong> {item.text}
                </>
              )}
            </li>
          ))}
        </ul>
      );
    }

    if (block.type === 'contact') {
      return (
        <div key={idx} className="legal-contact-card">
          <div className="legal-contact-title">{COMPANY_INFO.name}</div>
          <div className="legal-contact-meta">Registration: {COMPANY_INFO.rcNumber}</div>
          <div className="legal-contact-meta">{COMPANY_INFO.address}</div>
          <div className="legal-contact-email-row">
            <IoMailOutline size={16} color="#F07D3B" />
            <a href={`mailto:${COMPANY_INFO.email}`} className="legal-email-link">
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      );
    }

    if (block.type === 'deletion-cta') {
      return (
        <div key={idx} className="legal-deletion-banner">
          <div>
            <div className="legal-deletion-title">Account & Data Deletion Request</div>
            <p className="legal-deletion-sub">
              Need to delete your Riders account or personal data? Submit a request directly to our team.
            </p>
          </div>
          <button
            type="button"
            className="legal-primary-btn"
            onClick={() => {
              setDelSubmitted(false);
              setShowDeletionModal(true);
            }}
          >
            <IoTrashOutline size={15} />
            <span>Request Data Deletion</span>
          </button>
        </div>
      );
    }

    if (block.type === 'cookie-table') {
      return (
        <div key={idx} className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Purpose</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {COOKIE_TABLE_ROWS.map((row) => (
                <tr key={row.type}>
                  <td data-label="Type" className="legal-table-strong">{row.type}</td>
                  <td data-label="Purpose">{row.purpose}</td>
                  <td data-label="Example">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (block.type === 'data-safety-table') {
      return (
        <div key={idx} className="legal-data-safety-block">
          <div className="legal-table-controls">
            <div className="legal-search-box">
              <IoSearchOutline size={16} color="#8C7E79" />
              <input
                type="text"
                className="legal-search-input"
                placeholder="Search data type, purpose, or sharing..."
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
              />
            </div>
            <div className="legal-filter-pills" role="group" aria-label="Filter by data category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`legal-filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Data category</th>
                  <th>Data type</th>
                  <th>Collected?</th>
                  <th>Shared with third parties?</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {filteredDataSafetyRows.length > 0 ? (
                  filteredDataSafetyRows.map((row) => (
                    <tr key={`${row.category}-${row.dataType}`}>
                      <td data-label="Data category" className="legal-table-strong">{row.category}</td>
                      <td data-label="Data type">{row.dataType}</td>
                      <td data-label="Collected?">{row.collected}</td>
                      <td data-label="Shared with third parties?">{row.shared}</td>
                      <td data-label="Purpose">{row.purpose}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="legal-table-empty">
                      No matching data entries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (block.type === 'checklist') {
      const completedCount = DATA_SAFETY_CHECKLIST.filter((item) => checkedItems[item.id]).length;
      return (
        <div key={idx} className="legal-checklist-wrap">
          <div className="legal-checklist-header">
            <span className="legal-checklist-progress">
              {completedCount} of {DATA_SAFETY_CHECKLIST.length} completed
            </span>
          </div>
          <div className="legal-checklist-list">
            {DATA_SAFETY_CHECKLIST.map((item) => {
              const checked = !!checkedItems[item.id];
              return (
                <label
                  key={item.id}
                  className={`legal-checklist-item ${checked ? 'checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggleChecklist(item.id)}
                    className="legal-checkbox"
                  />
                  <span>{item.text}</span>
                </label>
              );
            })}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="legal-page-shell">
      {/* STICKY HEADER */}
      <header className="admin-navbar legal-navbar">
        <div className="admin-navbar-inner">
          <div className="admin-navbar-left">
            <button
              type="button"
              className="admin-brand-btn"
              onClick={() => navigate('/privacy-policy')}
            >
              <span className="admin-logo-grid-icon">
                <MciIcon name="view-grid" size={20} color="#F07D3B" />
              </span>
              <span className="admin-logo-text">RIDERS</span>
              <span className="admin-badge-tag">LEGAL</span>
            </button>
          </div>

          <nav className="admin-desktop-nav" aria-label="Legal Documents Navigation">
            {LEGAL_TABS.map((tab) => {
              const IconComp = TAB_ICONS[tab.key];
              const isActive = docKey === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  className={`admin-nav-pill ${isActive ? 'active' : ''}`}
                  onClick={() => navigate(tab.path)}
                >
                  <IconComp size={15} />
                  <span>{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="admin-navbar-right">
            <button
              type="button"
              className="legal-admin-link-btn"
              onClick={() => navigate('/admin/login')}
            >
              <span>Admin Sign In</span>
              <IoArrowForward size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DOCUMENT TABS */}
      <div className="legal-mobile-tabs-bar">
        <div className="legal-mobile-tabs-inner">
          {LEGAL_TABS.map((tab) => {
            const isActive = docKey === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                className={`legal-mobile-tab ${isActive ? 'active' : ''}`}
                onClick={() => navigate(tab.path)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="legal-container">
        {/* HERO BANNER */}
        <div className="legal-hero-card">
          <div className="legal-hero-top">
            <span className="admin-breadcrumb-label">
              RIDERS FOR HEALTH NIGERIA LIMITED • {COMPANY_INFO.packageId}
            </span>
            <div className="legal-hero-actions">
              <button type="button" className="legal-action-btn" onClick={handleCopyUrl}>
                {copiedLink ? <IoCheckmarkOutline size={15} color="#166534" /> : <IoCopyOutline size={15} />}
                <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
              </button>
              <button type="button" className="legal-action-btn" onClick={() => window.print()}>
                <IoPrintOutline size={15} />
                <span>Print</span>
              </button>
            </div>
          </div>

          <h1 className="legal-page-title">{doc.title}</h1>
          <p className="legal-page-sub">{doc.subtitle}</p>
          <div className="legal-meta-row">
            <span className="legal-date-pill">{doc.badge}</span>
            <span className="legal-meta-dot">•</span>
            <span className="legal-meta-text">{COMPANY_INFO.rcNumber}</span>
            <span className="legal-meta-dot">•</span>
            <span className="legal-meta-text">{COMPANY_INFO.address}</span>
          </div>
        </div>

        {/* MOBILE SECTION JUMP PILLS */}
        <div className="legal-mobile-toc">
          {doc.sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`legal-toc-pill ${activeSectionId === sec.id ? 'active' : ''}`}
              onClick={() => scrollToSection(sec.id)}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {/* TWO-COLUMN BODY */}
        <div className="legal-layout-grid">
          {/* STICKY SIDEBAR TOC (DESKTOP) */}
          <aside className="legal-sidebar" aria-label="Table of Contents">
            <div className="legal-sidebar-card">
              <div className="legal-sidebar-heading">ON THIS PAGE</div>
              <nav className="legal-toc-nav">
                {doc.sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    className={`legal-toc-link ${activeSectionId === sec.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(sec.id)}
                  >
                    {sec.title}
                  </button>
                ))}
              </nav>

              <div className="legal-sidebar-divider" />

              <div className="legal-sidebar-heading">ALL DOCUMENTS</div>
              <div className="legal-sidebar-docs">
                {LEGAL_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`legal-sidebar-doc-btn ${docKey === tab.key ? 'active' : ''}`}
                    onClick={() => navigate(tab.path)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* DOCUMENT ARTICLE */}
          <article className="legal-article-card">
            {doc.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="legal-section">
                <h2 className="legal-section-title">{sec.title}</h2>
                {sec.blocks.map((block, idx) => renderBlock(block, idx))}
              </section>
            ))}
          </article>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="legal-footer">
        <div className="legal-footer-inner">
          <div className="legal-footer-brand">
            <strong>{COMPANY_INFO.name}</strong> ({COMPANY_INFO.rcNumber}) — {COMPANY_INFO.address}
          </div>
          <div className="legal-footer-links">
            {LEGAL_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`legal-footer-link ${docKey === tab.key ? 'active' : ''}`}
                onClick={() => navigate(tab.path)}
              >
                {tab.label}
              </button>
            ))}
            <button
              type="button"
              className="legal-footer-link"
              onClick={() => navigate('/admin/login')}
            >
              Admin Portal
            </button>
          </div>
        </div>
      </footer>

      {/* DATA DELETION REQUEST MODAL */}
      {showDeletionModal && (
        <div
          className="rn-modal-overlay"
          onClick={() => setShowDeletionModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="deletion-modal-title"
        >
          <div
            className="rn-modal-card"
            style={{ maxWidth: 460 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rn-modal-handle" />
            <div className="legal-modal-header">
              <div>
                <h3 id="deletion-modal-title" className="rn-modal-title">
                  Request Account & Data Deletion
                </h3>
                <p className="rn-modal-sub" style={{ marginBottom: 0 }}>
                  Submit a deletion request to {COMPANY_INFO.email}.
                </p>
              </div>
              <button
                type="button"
                className="legal-modal-close"
                onClick={() => setShowDeletionModal(false)}
                aria-label="Close modal"
              >
                <IoCloseOutline size={20} />
              </button>
            </div>

            {delSubmitted ? (
              <div className="legal-modal-success">
                <p>
                  Your email client has been opened with a pre-filled deletion request to{' '}
                  <strong>{COMPANY_INFO.email}</strong>. If it did not open automatically, please
                  email <strong>{COMPANY_INFO.email}</strong> directly with your account email.
                </p>
                <button
                  type="button"
                  className="legal-primary-btn"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
                  onClick={() => setShowDeletionModal(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDeletionSubmit} className="legal-deletion-form">
                <div className="rn-modal-form-group">
                  <label className="rn-modal-field-label" htmlFor="del-name">
                    Full Name
                  </label>
                  <input
                    id="del-name"
                    type="text"
                    required
                    className="rn-modal-text-input"
                    value={delName}
                    onChange={(e) => setDelName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="rn-modal-form-group">
                  <label className="rn-modal-field-label" htmlFor="del-email">
                    Account Email Address
                  </label>
                  <input
                    id="del-email"
                    type="email"
                    required
                    className="rn-modal-text-input"
                    value={delEmail}
                    onChange={(e) => setDelEmail(e.target.value)}
                    placeholder="you@organization.org"
                  />
                </div>

                <div className="rn-modal-form-group">
                  <label className="rn-modal-field-label" htmlFor="del-role">
                    Account Role
                  </label>
                  <select
                    id="del-role"
                    className="rn-modal-text-input"
                    value={delRole}
                    onChange={(e) => setDelRole(e.target.value)}
                  >
                    <option value="Driver / Rider">Driver / Rider</option>
                    <option value="Dispatch / RFH Staff">Dispatch / RFH Staff</option>
                    <option value="Client / Program Partner">Client / Program Partner</option>
                  </select>
                </div>

                <div className="rn-modal-form-group">
                  <label className="rn-modal-field-label" htmlFor="del-notes">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    id="del-notes"
                    rows={3}
                    className="rn-modal-text-input"
                    value={delNotes}
                    onChange={(e) => setDelNotes(e.target.value)}
                    placeholder="Phone number or reason for deletion..."
                  />
                </div>

                <div className="legal-modal-actions">
                  <button
                    type="button"
                    className="legal-action-btn"
                    onClick={() => setShowDeletionModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="legal-primary-btn">
                    <IoMailOutline size={15} />
                    <span>Open Email Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
