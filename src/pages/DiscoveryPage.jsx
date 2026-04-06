import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, SlidersHorizontal, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProperties } from '../services/propertyService';
import { formatINRCompact } from '../utils/formatCurrency';

const FILTERS = ['All', 'In Progress', 'Upcoming', 'Completed'];

const statusColor = {
  'In Progress': 'badge-accent',
  'Upcoming': 'badge-dark',
  'Completed': 'badge-success',
};

/* ── Property Card ─────────────────────────────── */
const PropertyCard = ({ property, index }) => {
  const pct = Math.min(100, Math.round((property.raisedSoFar / property.totalFunding) * 100));

  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      layout
    >
      {/* Image */}
      <div className="project-img-wrap">
        <img src={property.images?.[0] || property.image} alt={property.name} />
        <div className="project-img-overlay" />
        <div className="project-status-badge">
          <span className={`badge ${statusColor[property.status] || 'badge-dark'}`}>
            {property.status}
          </span>
        </div>
        {/* IRR badge top-right */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          borderRadius: 8, padding: '4px 10px',
          fontSize: 12, fontWeight: 800, color: '#4ade80', fontFamily: 'JetBrains Mono, monospace'
        }}>
          IRR {property.irr}%
        </div>
      </div>

      {/* Body */}
      <div className="project-body">
        <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{property.name}</h3>
        <div className="project-location">
          <MapPin size={12} /> {property.location}
        </div>

        {/* Key metrics row */}
        <div className="project-returns-row">
          <div>
            <div className="project-meta-label">Annual Returns</div>
            <div className="project-meta-value">{property.returns}%</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="project-meta-label">Min. Ticket</div>
            <div className="project-meta-value dark" style={{ fontSize: '1.1rem' }}>
              {formatINRCompact(property.ticketSize)}
            </div>
          </div>
        </div>

        {/* Total funding */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 10, color: 'var(--text-muted)' }}>
          <span>Total Funding</span>
          <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
            {formatINRCompact(property.totalFunding)}
          </span>
        </div>

        {/* Funding progress */}
        {property.raisedSoFar > 0 && (
          <div className="project-progress-section">
            <div className="progress-label">
              <span>Funded</span>
              <span style={{ color: 'var(--accent)' }}>{pct}%</span>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.1 }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="project-actions">
          <Link
            to={`/projects/${property.id}`}
            className="btn btn-outline btn-sm"
          >
            Details
          </Link>
          <button className="btn btn-primary btn-sm">
            Invest Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Discovery Page ────────────────────────────── */
const DiscoveryPage = () => {
  const [filter, setFilter] = useState('All');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProperties().then((data) => {
      setProperties(data);
      setLoading(false);
    });
  }, []);

  const filtered = filter === 'All'
    ? properties
    : properties.filter((p) => p.status === filter);

  return (
    <div style={{ paddingBottom: 60 }}>
      {/* ── Hero ── */}
      <section className="projects-hero-section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="eyebrow">Investment Opportunities</div>
            <h1 style={{ marginBottom: '1rem' }}>Discover High-Yield Projects</h1>
            <p style={{ maxWidth: 600, margin: '0 auto', fontSize: '1.125rem' }}>
              Every project is RERA-registered, legally audited, and structured through a ring-fenced SPV
              before opening to investors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Bar ── */}
      <div className="filter-section">
        <div className="container">
          <div className="filter-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)' }}>
              <SlidersHorizontal size={16} />
              <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Filter
              </span>
            </div>
            <div className="filter-chips">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter-chip ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Live stats */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#4ade80', fontSize: 13, fontWeight: 700 }}>
              <TrendingUp size={14} />
              {filtered.length} Opportunities
            </div>
          </div>
        </div>
      </div>

      {/* ── Cards Grid ── */}
      <div className="container">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
            <div className="btn-spinner" style={{ width: 40, height: 40, borderWidth: 4, margin: '0 auto 16px' }} />
            <p>Loading investment opportunities…</p>
          </div>
        ) : (
          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <p>No projects match this filter.</p>
          </div>
        )}
      </div>

      {/* ── CTA Banner ── */}
      <div className="container" style={{ marginTop: 60 }}>
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 style={{ color: 'white', marginBottom: 8 }}>Can't find what you're looking for?</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              Register your interest and we'll notify you when new projects launch.
            </p>
          </div>
          <Link to="/dashboard" className="btn btn-primary btn-lg" style={{ display: 'inline-flex', whiteSpace: 'nowrap' }}>
            Join Waitlist <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default DiscoveryPage;
