import React from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Shield, CreditCard, FileText,
  LogOut, ChevronRight, Camera, CheckCircle2, Plus, Download,
} from 'lucide-react';

/* ── Sidebar Nav Items ── */
const NAV = [
  { label: 'Personal Details', icon: User, path: '' },
  { label: 'KYC Verification', icon: Shield, path: 'kyc' },
  { label: 'Bank Accounts', icon: CreditCard, path: 'bank' },
  { label: 'Documents', icon: FileText, path: 'docs' },
];

/* ── Section: Profile ── */
const ProfileSection = () => (
  <motion.div
    key="profile"
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -16 }}
    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="eyebrow">Account</div>
    <h2 style={{ marginBottom: 4 }}>Personal Details</h2>
    <p style={{ marginBottom: 0 }}>Manage your basic profile information.</p>

    <div className="detail-grid">
      {[
        { label: 'Full Name', value: 'Arjun Sharma' },
        { label: 'Date of Birth', value: '15 March 1992' },
        { label: 'Email Address', value: 'arjun.s@example.com' },
        { label: 'Phone Number', value: '+91 999 888 7766' },
        { label: 'PAN Number', value: 'XXXXX5678A' },
        { label: 'City', value: 'Gurgaon, Haryana' },
      ].map(({ label, value }) => (
        <div key={label} className="detail-cell">
          <div className="detail-cell-label">{label}</div>
          <div className="detail-cell-value">{value}</div>
        </div>
      ))}
    </div>

    <div style={{ marginTop: 28 }}>
      <button className="btn btn-primary">Save Changes</button>
    </div>
  </motion.div>
);

/* ── Section: KYC ── */
const KYCSection = () => (
  <motion.div
    key="kyc"
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -16 }}
    transition={{ duration: 0.3 }}
  >
    <div className="eyebrow">Compliance</div>
    <h2>KYC Verification</h2>

    <div className="kyc-status-card">
      <div className="kyc-icon">
        <CheckCircle2 size={28} />
      </div>
      <div>
        <h4>Verification Complete</h4>
        <p style={{ marginBottom: 0, color: 'var(--success)', fontWeight: 600 }}>
          Your account was verified on 10 April 2026
        </p>
      </div>
    </div>

    <div className="detail-grid" style={{ marginTop: 28 }}>
      {[
        { label: 'Aadhaar Status', value: 'Verified ✓' },
        { label: 'PAN Status', value: 'Verified ✓' },
        { label: 'Video KYC', value: 'Completed ✓' },
        { label: 'Risk Profile', value: 'Moderate' },
      ].map(({ label, value }) => (
        <div key={label} className="detail-cell">
          <div className="detail-cell-label">{label}</div>
          <div className="detail-cell-value" style={{ color: value.includes('✓') ? 'var(--success)' : undefined }}>{value}</div>
        </div>
      ))}
    </div>
  </motion.div>
);

/* ── Section: Bank ── */
const BankSection = () => (
  <motion.div
    key="bank"
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -16 }}
    transition={{ duration: 0.3 }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <div className="eyebrow">Finance</div>
        <h2>Bank Accounts</h2>
      </div>
      <button className="btn btn-primary btn-sm">
        <Plus size={16} /> Add Account
      </button>
    </div>

    <div className="bank-item">
      <div className="bank-logo">HDFC</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 800, marginBottom: 4 }}>HDFC Bank Ltd.</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: 'var(--text-muted)' }}>
          XXXX XXXX 4589&nbsp;&nbsp;|&nbsp;&nbsp;IFSC: HDFC0000123
        </div>
      </div>
      <span className="badge badge-accent">Primary</span>
    </div>

    <p style={{ marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
      Withdrawals are processed to your primary account within 7 business days.
    </p>
  </motion.div>
);

/* ── Section: Documents ── */
const DocsSection = () => (
  <motion.div
    key="docs"
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -16 }}
    transition={{ duration: 0.3 }}
  >
    <div className="eyebrow">Records</div>
    <h2 style={{ marginBottom: 24 }}>Documents</h2>

    {['PAN Card', 'Aadhaar Card', 'Cancelled Cheque', 'Latest ITR'].map(doc => (
      <div key={doc} className="doc-row">
        <div className="doc-icon">
          <FileText size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{doc}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Uploaded · Verified</div>
        </div>
        <button className="btn btn-ghost btn-sm" style={{ gap: 6 }}>
          <Download size={14} /> Download
        </button>
      </div>
    ))}
  </motion.div>
);

/* ── Dashboard ── */
const Dashboard = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '') return location.pathname === '/dashboard' || location.pathname === '/dashboard/';
    return location.pathname.includes(`/dashboard/${path}`);
  };

  return (
    <div className="dashboard-page container" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar-wrap">
          {/* Profile Card */}
          <motion.div
            className="profile-card-top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="avatar-wrap">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Arjun Sharma"
              />
              <button className="avatar-edit-btn">
                <Camera size={12} />
              </button>
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Arjun Sharma</h3>
            <span className="badge badge-success">
              <CheckCircle2 size={10} /> Verified
            </span>
            <div style={{ marginTop: 14, fontSize: 13, color: 'var(--text-muted)' }}>
              Member since Jan 2024
            </div>
          </motion.div>

          {/* Nav */}
          <motion.nav
            className="dashboard-nav"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            {NAV.map(({ label, icon: Icon, path }) => (
              <NavLink
                key={path}
                to={`/dashboard${path ? `/${path}` : ''}`}
                end={path === ''}
                className={({ isActive: a }) => `dash-nav-item ${a ? 'active' : ''}`}
              >
                <Icon size={18} strokeWidth={isActive(path) ? 2.5 : 1.8} />
                <span>{label}</span>
                <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.4 }} />
              </NavLink>
            ))}

            <button className="logout-btn">
              <LogOut size={16} /> Log Out
            </button>
          </motion.nav>
        </aside>

        {/* Content */}
        <motion.main
          className="dash-content-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route index element={<ProfileSection />} />
              <Route path="kyc" element={<KYCSection />} />
              <Route path="bank" element={<BankSection />} />
              <Route path="docs" element={<DocsSection />} />
            </Routes>
          </AnimatePresence>
        </motion.main>
      </div>
    </div>
  );
};

export default Dashboard;
