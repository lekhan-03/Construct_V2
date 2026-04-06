import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, LogOut, User, LayoutDashboard, PieChart, ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Invest', to: '/portfolio' },
    { label: 'Projects', to: '/projects' },
    { label: 'Dashboard', to: '/dashboard' },
  ];

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="nav-logo-dot" />
            V2 VENTURES
          </Link>

          {/* Desktop Links */}
          <ul className="nav-links desktop-only">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA / User */}
          <div className="nav-cta desktop-only">
            {isAuthenticated ? (
              <div className="nav-user-wrap" ref={profileRef}>
                <button
                  className="nav-avatar-btn"
                  onClick={() => setProfileOpen((o) => !o)}
                >
                  <img src={user.avatar} alt={user.name} className="nav-avatar" />
                  <span className="nav-user-name">{user.name.split(' ')[0]}</span>
                  <ChevronDown
                    size={14}
                    style={{ transition: 'transform 0.2s', transform: profileOpen ? 'rotate(180deg)' : 'none' }}
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      className="nav-profile-dropdown"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                    >
                      {/* User card */}
                      <div className="nav-dd-user">
                        <img src={user.avatar} alt={user.name} className="nav-dd-avatar" />
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 14 }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
                        </div>
                      </div>

                      <div style={{ borderTop: '1px solid var(--border)', margin: '8px 0' }} />

                      <Link
                        to="/dashboard"
                        className="nav-dd-item"
                        onClick={() => setProfileOpen(false)}
                      >
                        <User size={15} /> Account Details
                      </Link>
                      <Link
                        to="/portfolio"
                        className="nav-dd-item"
                        onClick={() => setProfileOpen(false)}
                      >
                        <PieChart size={15} /> My Portfolio
                      </Link>
                      <Link
                        to="/dashboard/docs"
                        className="nav-dd-item"
                        onClick={() => setProfileOpen(false)}
                      >
                        <LayoutDashboard size={15} /> Documents
                      </Link>

                      <div style={{ borderTop: '1px solid var(--border)', margin: '8px 0' }} />

                      <button className="nav-dd-item logout" onClick={handleLogout}>
                        <LogOut size={15} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                <Link to="/login" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="btn btn-ghost mobile-only"
            onClick={() => setMobileOpen((o) => !o)}
            style={{ padding: '8px', borderRadius: '10px' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: '100%',
                left: '16px',
                right: '16px',
                background: 'var(--surface)',
                borderRadius: '16px',
                padding: '12px',
                boxShadow: 'var(--shadow-glass)',
                border: '1px solid var(--border)',
                zIndex: 200,
              }}
            >
              {/* User info (if logged in) */}
              {isAuthenticated && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px 12px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
                  <img src={user.avatar} alt={user.name} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>{user.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</div>
                  </div>
                </div>
              )}

              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `dash-nav-item ${isActive ? 'active' : ''}`}
                >
                  {l.label}
                </NavLink>
              ))}

              <div style={{ borderTop: '1px solid var(--border)', marginTop: '8px', paddingTop: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {isAuthenticated ? (
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ justifyContent: 'center', gridColumn: '1 / -1' }}
                    onClick={() => { handleLogout(); setMobileOpen(false); }}
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-outline btn-sm" style={{ justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>Login</Link>
                    <Link to="/login" className="btn btn-primary btn-sm" style={{ justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>Get Started</Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
