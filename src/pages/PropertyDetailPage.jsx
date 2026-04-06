import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, MapPin, ArrowRight, Shield, Building2,
  TrendingUp, CheckCircle, AlertCircle, Users, FileText, Calculator
} from 'lucide-react';
import { getPropertyById } from '../services/propertyService';
import { calcROI, returnMultiplier } from '../utils/roiCalculator';
import { formatINR, formatINRCompact } from '../utils/formatCurrency';
import { useAuth } from '../context/AuthContext';

/* ── Image Carousel ─────────────────────────────── */
const Carousel = ({ images = [] }) => {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((to) => {
    setDir(to > idx ? 1 : -1);
    setIdx((to + images.length) % images.length);
  }, [idx, images.length]);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => go(idx + 1), 4000);
    return () => clearInterval(id);
  }, [idx, go]);

  return (
    <div className="carousel-wrap">
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.img
          key={idx}
          src={images[idx]}
          alt={`Property image ${idx + 1}`}
          custom={dir}
          variants={{
            enter: (d) => ({ x: d * 80, opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (d) => ({ x: d * -80, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="carousel-img"
        />
      </AnimatePresence>

      {/* Controls */}
      {images.length > 1 && (
        <>
          <button className="carousel-btn carousel-prev" onClick={() => go(idx - 1)}>
            <ChevronLeft size={20} />
          </button>
          <button className="carousel-btn carousel-next" onClick={() => go(idx + 1)}>
            <ChevronRight size={20} />
          </button>
          <div className="carousel-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === idx ? 'active' : ''}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}

      {/* Overlay badge */}
      <div className="carousel-count">
        {idx + 1} / {images.length}
      </div>
    </div>
  );
};

/* ── SPV Structure ───────────────────────────────── */
const SPVStructure = ({ spv }) => {
  const steps = [
    { icon: Users, label: 'Investors', desc: 'You & other verified investors pool capital' },
    { icon: Shield, label: 'SPV Entity', desc: spv?.entity || 'Special Purpose Vehicle' },
    { icon: Building2, label: 'Project Asset', desc: `${spv?.type} · Reg: ${spv?.regNo?.slice(0, 12)}…` },
    { icon: TrendingUp, label: 'Returns', desc: 'Quarterly distributions to your account' },
  ];
  return (
    <div className="spv-flow">
      {steps.map(({ icon: Icon, label, desc }, i) => (
        <React.Fragment key={label}>
          <motion.div
            className="spv-step"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.45 }}
          >
            <div className="spv-icon"><Icon size={20} /></div>
            <div className="spv-step-label">{label}</div>
            <div className="spv-step-desc">{desc}</div>
          </motion.div>
          {i < steps.length - 1 && <div className="spv-arrow"><ChevronRight size={18} /></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

/* ── ROI Calculator ──────────────────────────────── */
const ROICalculator = ({ annualRate }) => {
  const [amount, setAmount] = useState(500000);
  const [years, setYears] = useState(5);
  const results = calcROI(amount, annualRate, years);
  const multiplier = returnMultiplier(amount, annualRate, years);

  return (
    <div className="roi-calc">
      <div className="roi-calc-header">
        <Calculator size={20} />
        <h3>Interactive ROI Calculator</h3>
      </div>

      {/* Inputs */}
      <div className="roi-inputs">
        <div className="input-group">
          <label className="input-label">Investment Amount</label>
          <div style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                fontWeight: 700, color: 'var(--text-secondary)'
              }}
            >₹</span>
            <input
              type="number"
              className="input-field"
              value={amount}
              min={50000}
              step={50000}
              onChange={(e) => setAmount(Math.max(50000, +e.target.value))}
              style={{ paddingLeft: 32 }}
            />
          </div>
          <input
            type="range"
            min={50000}
            max={10000000}
            step={50000}
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
            className="roi-slider"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            <span>₹50K</span><span>₹1 Cr</span>
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Projection Period</label>
          <div className="roi-year-chips">
            {[1, 2, 3, 5, 7, 10].map((y) => (
              <button
                key={y}
                className={`filter-chip ${years === y ? 'active' : ''}`}
                onClick={() => setYears(y)}
              >
                {y}Y
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="roi-summary">
        <div className="roi-summary-item">
          <div className="roi-summary-label">Invested</div>
          <div className="roi-summary-value">{formatINR(amount)}</div>
        </div>
        <div className="roi-summary-item accent">
          <div className="roi-summary-label">Returns in {years}Y</div>
          <div className="roi-summary-value">{formatINR(results.at(-1)?.gain ?? 0)}</div>
        </div>
        <div className="roi-summary-item">
          <div className="roi-summary-label">Final Value</div>
          <div className="roi-summary-value">{formatINR(results.at(-1)?.value ?? 0)}</div>
        </div>
        <div className="roi-summary-item highlight">
          <div className="roi-summary-label">Multiplier</div>
          <div className="roi-summary-value">{multiplier}×</div>
        </div>
      </div>

      {/* Year-by-year table */}
      <div className="roi-table-wrap scroll-x">
        <table className="holdings-table roi-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Portfolio Value</th>
              <th>Total Return</th>
              <th>Return %</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.year}>
                <td style={{ fontWeight: 700 }}>Year {r.year}</td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>{formatINR(r.value)}</td>
                <td style={{ color: 'var(--success)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>+{formatINR(r.gain)}</td>
                <td style={{ color: 'var(--accent)', fontWeight: 800 }}>{r.gainPct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14 }}>
        * Projections based on historical IRR. Returns are not guaranteed. Past performance is not indicative of future results.
      </p>
    </div>
  );
};

/* ── Progress Bar ────────────────────────────────── */
const FundingProgress = ({ raised, total }) => {
  const pct = Math.min(100, Math.round((raised / total) * 100));
  return (
    <div className="funding-progress">
      <div className="progress-label">
        <span>Funding Progress</span>
        <span style={{ color: 'var(--accent)' }}>{pct}% Raised</span>
      </div>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginTop: 8 }}>
        <span style={{ color: 'var(--text-muted)' }}>Raised: <strong>{formatINRCompact(raised)}</strong></span>
        <span style={{ color: 'var(--text-muted)' }}>Target: <strong>{formatINRCompact(total)}</strong></span>
      </div>
    </div>
  );
};

/* ── Main Page ───────────────────────────────────── */
const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getPropertyById(id)
      .then((p) => { setProperty(p); setLoading(false); })
      .catch(() => { setError('Property not found'); setLoading(false); });
  }, [id]);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="btn-spinner" style={{ width: 40, height: 40, borderWidth: 4 }} />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <AlertCircle size={48} style={{ color: 'var(--text-muted)', marginBottom: 16 }} />
        <h2>Property not found</h2>
        <Link to="/projects" className="btn btn-primary" style={{ marginTop: 24 }}>
          ← Back to Projects
        </Link>
      </div>
    );
  }

  const statusBadge = {
    'In Progress': 'badge-accent',
    'Upcoming': 'badge-dark',
    'Completed': 'badge-success',
  }[property.status] || 'badge-dark';

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* ── Back nav ── */}
      <div className="container" style={{ paddingTop: 24 }}>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-ghost btn-sm"
          style={{ gap: 6, paddingLeft: 0 }}
        >
          <ChevronLeft size={16} /> All Projects
        </button>
      </div>

      {/* ── Hero Carousel ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Carousel images={property.images} />
      </motion.div>

      {/* ── Main Content ── */}
      <div className="container">
        <div className="property-detail-grid">

          {/* Left: Info */}
          <div>
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span className={`badge ${statusBadge}`}>{property.status}</span>
                <span className="badge badge-dark">{property.type}</span>
                {property.specs.rera && (
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                    RERA: {property.specs.rera}
                  </span>
                )}
              </div>
              <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.2, marginBottom: 6 }}>
                {property.name}
              </h1>
              <p style={{ color: 'var(--accent)', fontStyle: 'italic', fontSize: 18, marginBottom: 12 }}>
                {property.tagline}
              </p>
              <div className="project-location" style={{ fontSize: 15 }}>
                <MapPin size={14} /> {property.location}
              </div>
            </motion.div>

            {/* Key Metrics */}
            <motion.div
              className="detail-metrics-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {[
                { label: 'Annual Returns', value: `${property.returns}%`, accent: true },
                { label: 'IRR', value: `${property.irr}%`, accent: true },
                { label: 'Min. Ticket Size', value: formatINRCompact(property.ticketSize) },
                { label: 'Completion', value: property.expectedCompletion },
              ].map(({ label, value, accent }) => (
                <div key={label} className="detail-metric-card">
                  <div className="detail-metric-label">{label}</div>
                  <div className={`detail-metric-value ${accent ? 'accent' : ''}`}>{value}</div>
                </div>
              ))}
            </motion.div>

            {/* Funding Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ marginTop: 24 }}
            >
              <FundingProgress raised={property.raisedSoFar} total={property.totalFunding} />
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{ marginTop: 28 }}
            >
              <h3 style={{ marginBottom: 12 }}>About this Project</h3>
              <p style={{ fontSize: 15, lineHeight: 1.85 }}>{property.description}</p>
            </motion.div>

            {/* Specs */}
            <motion.div
              className="modal-specs-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ marginTop: 24 }}
            >
              {[
                { label: 'Land Area', value: property.specs.area },
                { label: 'Total Units', value: property.specs.units },
                { label: 'Timeline', value: property.specs.timeline },
              ].map((s) => (
                <div key={s.label} className="spec-item">
                  <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 4 }}>
                    {s.label}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{s.value}</div>
                </div>
              ))}
            </motion.div>

            {/* Documents */}
            {property.documents?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                style={{ marginTop: 32 }}
              >
                <h3 style={{ marginBottom: 14 }}>Legal Documents</h3>
                {property.documents.map((doc) => (
                  <div key={doc.name} className="doc-row" style={{ marginBottom: 10 }}>
                    <div className="doc-icon"><FileText size={18} /></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{doc.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                        Signed · {doc.signed}
                      </div>
                    </div>
                    <span className="badge badge-success">
                      <CheckCircle size={10} /> Verified
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right: Sticky sidebar */}
          <div>
            {/* Invest CTA card */}
            <motion.div
              className="detail-invest-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
            >
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700 }}>
                Minimum Investment
              </div>
              <div style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent)', margin: '8px 0 16px' }}>
                {formatINR(property.minInvestment)}
              </div>

              <div style={{ padding: '14px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
                {[
                  { label: 'Annual Returns', value: `${property.returns}%` },
                  { label: 'IRR', value: `${property.irr}%` },
                  { label: 'Completion', value: property.expectedCompletion },
                  { label: 'Trustee', value: property.spvStructure?.trustee?.split(' ').slice(0, 2).join(' ') },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
                    <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                    <span style={{ fontWeight: 700 }}>{value}</span>
                  </div>
                ))}
              </div>

              {isAuthenticated ? (
                <button className="btn btn-primary btn-full btn-lg">
                  Invest Now <ArrowRight size={18} />
                </button>
              ) : (
                <Link
                  to="/login"
                  state={{ from: { pathname: `/projects/${property.id}` } }}
                  className="btn btn-primary btn-full btn-lg"
                  style={{ display: 'flex', justifyContent: 'center' }}
                >
                  Sign In to Invest <ArrowRight size={18} />
                </Link>
              )}

              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14, textAlign: 'center' }}>
                🔒 RERA Registered · Legally verified · Insured
              </p>
            </motion.div>

            {/* RERA & compliance */}
            <motion.div
              className="sidebar-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={{ marginTop: 16 }}
            >
              <h4 style={{ marginBottom: 14 }}>Compliance & Safety</h4>
              {[
                '✓ RERA Registered & Compliant',
                '✓ SPV legally ring-fenced',
                '✓ Independent audit quarterly',
                '✓ Trustee-monitored funds',
              ].map((item) => (
                <div key={item} style={{ fontSize: 14, padding: '6px 0', borderBottom: '1px solid var(--border)', color: 'var(--success)' }}>
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── SPV Structure ── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: 60 }}
        >
          <div className="section-header" style={{ marginBottom: 40 }}>
            <div className="eyebrow">Legal Structure</div>
            <h2>How Your Investment is Protected</h2>
            <p>Every investment flows through a legally registered Special Purpose Vehicle, ensuring your capital is ring-fenced from any other obligations.</p>
          </div>
          <SPVStructure spv={property.spvStructure} />
        </motion.section>

        {/* ── ROI Calculator ── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: 60 }}
        >
          <div className="section-header" style={{ marginBottom: 40 }}>
            <div className="eyebrow">Wealth Estimator</div>
            <h2>Calculate Your Returns</h2>
            <p>Enter your investment amount and see your projected 5-year return breakdown.</p>
          </div>
          <ROICalculator annualRate={property.irr} />
        </motion.section>

        {/* ── CTA Banner ── */}
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: 60 }}
        >
          <div>
            <h2 style={{ color: 'white', marginBottom: 8 }}>Ready to Invest in {property.name}?</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>
              {formatINRCompact(property.raisedSoFar)} raised · Only {formatINRCompact(property.totalFunding - property.raisedSoFar)} remaining
            </p>
          </div>
          {isAuthenticated ? (
            <button className="btn btn-primary btn-lg">
              Start Investing <ArrowRight size={18} />
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary btn-lg" style={{ display: 'inline-flex' }}>
              Sign In to Invest <ArrowRight size={18} />
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
