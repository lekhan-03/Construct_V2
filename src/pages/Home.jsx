import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  TrendingUp,
  ShieldCheck,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from 'lucide-react';

/* ── Animation Variants ────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* ── Ticker Data ───────────────────────── */
const tickers = [
  { label: 'Grand Horizon', val: '+12.5%', type: 'up' },
  { label: 'V2 Tech Hub', val: '+14.2%', type: 'up' },
  { label: 'Heritage Towers', val: '+11.8%', type: 'up' },
  { label: 'Total Invested', val: '₹250Cr+', type: 'up' },
  { label: 'Active Projects', val: '32', type: 'neutral' },
  { label: 'Grand Horizon', val: '+12.5%', type: 'up' },
  { label: 'V2 Tech Hub', val: '+14.2%', type: 'up' },
  { label: 'Heritage Towers', val: '+11.8%', type: 'up' },
  { label: 'Total Invested', val: '₹250Cr+', type: 'up' },
];

const services = [
  {
    Icon: Building2,
    title: 'Construction & Development',
    desc: 'State-of-the-art residential & commercial projects built with industrial precision.',
  },
  {
    Icon: TrendingUp,
    title: 'Investment Platform',
    desc: 'Direct fractional investment in high-yield construction assets with real-time growth tracking.',
  },
  {
    Icon: ShieldCheck,
    title: 'Secure Returns',
    desc: 'Legally compliant, insured investment structures with guaranteed minimum return bands.',
  },
];

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '₹250Cr', label: 'Total AUM' },
  { value: '12%+', label: 'Avg. Annual Returns' },
  { value: '10K+', label: 'Happy Investors' },
];

const features = [
  'RERA registered & legally compliant',
  'Quarterly returns credited automatically',
  'Anytime withdrawal with 7-day processing',
  'Real-time project progress tracking',
];

const Home = () => (
  <div>
    {/* ── HERO ─────────────────────────── */}
    <section className="hero-section">
      <div className="hero-bg" />
      <div className="container">
        <div className="hero-inner">
          {/* Left */}
          <div>
            <motion.div
              className="hero-eyebrow"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <span className="dot" />
              Building the Future of Wealth
            </motion.div>

            <motion.h1
              className="hero-headline"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              We Build{' '}
              <span className="gradient-text">Foundations.</span>
              <br />
              You Build Wealth.
            </motion.h1>

            <motion.p className="hero-sub" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
              Invest in high-growth construction projects and watch your wealth compound in real-time.
              The modern standard for industrial-grade alternative investments.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <Link to="/portfolio" className="btn btn-primary btn-lg">
                Start Investing <ArrowRight size={18} />
              </Link>
              <Link to="/projects" className="btn btn-outline btn-lg">
                View Projects
              </Link>
            </motion.div>

            <motion.div className="hero-stats" variants={fadeUp} initial="hidden" animate="visible" custom={4}>
              {stats.slice(0, 3).map(s => (
                <div key={s.label}>
                  <div className="hero-stat-val">{s.value}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Image + floating cards */}
          <motion.div
            className="hero-visual animate-float"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-image-wrap">
              <img
                src="https://png.pngtree.com/background/20230618/original/pngtree-residential-building-under-construction-3d-rendering-with-excavator-and-crane-picture-image_3757584.jpg"
                alt="Construction site"
              />
              <div className="hero-image-overlay" />
            </div>

            {/* Floating card – live returns */}
            <motion.div
              className="hero-floating-card card-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="floating-icon">
                <TrendingUp size={20} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 2 }}>
                  Live Returns
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, fontFamily: 'JetBrains Mono, monospace', color: 'var(--success)' }}>
                  +14.2%
                </div>
              </div>
            </motion.div>

            {/* Floating card – investors */}
            <motion.div
              className="hero-floating-card card-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="floating-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 2 }}>
                  Investors
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, fontFamily: 'JetBrains Mono, monospace' }}>10K+</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ── TICKER ─────────────────────────── */}
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {[...tickers, ...tickers].map((t, i) => (
          <div key={i} className="ticker-item">
            <span>{t.label}</span>
            <span className="tick-val" style={{ color: t.type === 'up' ? '#4ade80' : 'var(--accent)' }}>
              {t.val}
            </span>
            <span style={{ opacity: 0.2, margin: '0 8px' }}>|</span>
          </div>
        ))}
      </div>
    </div>

    {/* ── SERVICES ─────────────────────── */}
    <section className="services-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">What We Do</div>
          <h2>An Integrated Build‑to‑Invest Platform</h2>
          <p>We handle every stage from ground-breaking to profit-generating, giving you a single window into high-yield real estate.</p>
        </motion.div>

        <div className="grid grid-3">
          {services.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="service-icon">
                <Icon size={26} strokeWidth={1.8} />
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>{title}</h3>
              <p style={{ fontSize: 15 }}>{desc}</p>
              <Link
                to="/projects"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--accent)', fontWeight: 700, fontSize: 14, marginTop: 8 }}
              >
                Learn more <ChevronRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── STATS BAR ─────────────────────── */}
    <div className="stats-bar">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>

    {/* ── ABOUT ─────────────────────────── */}
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=900"
                alt="V2 Ventures team"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="eyebrow">About V2 Ventures</div>
            <h2>Building Trust Since 2010</h2>
            <p style={{ marginTop: '1.25rem' }}>
              Founded on the principle that construction and wealth creation should be seamlessly integrated,
              V2 Ventures has spent over a decade executing high-precision projects across India.
              We give investors direct access to a class of returns previously available only to institutions.
            </p>

            <div className="about-features">
              {features.map(f => (
                <div key={f} className="about-feature-row">
                  <div className="feature-check"><CheckCircle size={14} /></div>
                  <span style={{ fontSize: 15 }}>{f}</span>
                </div>
              ))}
            </div>

            <Link to="/portfolio" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              Start Investing <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ── CONTACT ───────────────────────── */}
    <section className="contact-section">
      <div className="container">
        <div className="contact-grid">
          {/* Form */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="eyebrow">Contact Us</div>
            <h2 style={{ marginBottom: '2rem' }}>Get In Touch</h2>
            <form className="contact-form">
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input type="text" className="input-field" placeholder="Arjun Sharma" />
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input type="email" className="input-field" placeholder="arjun@example.com" />
              </div>
              <div className="input-group">
                <label className="input-label">Message</label>
                <textarea className="input-field" placeholder="Tell us about your investment goals..." />
              </div>
              <button type="submit" className="btn btn-primary btn-full">Send Message</button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <div className="eyebrow" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)' }}>
              Office Details
            </div>
            <h2 style={{ marginTop: '1rem', color: 'white' }}>Let's Build Together</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '1rem', marginBottom: '2.5rem' }}>
              We're open Mon–Sat, 9AM–7PM IST. Reach us through any of these channels.
            </p>

            {[
              { Icon: MapPin, label: 'Address', value: '12th Floor, DLF Cyber City Phase III, Gurgaon 122002' },
              { Icon: Phone, label: 'Phone', value: '+91 999 000 1234' },
              { Icon: Mail, label: 'Email', value: 'contact@v2ventures.in' },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="contact-info-row">
                <div className="contact-info-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', fontWeight: 700, marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, fontWeight: 500 }}>{value}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
