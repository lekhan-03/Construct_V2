import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/* ── 3D Floating Building (pure CSS + JS) ─── */
const Building3D = () => {
  const ref = useRef(null);
  useEffect(() => {
    let frame;
    let t = 0;
    const animate = () => {
      t += 0.008;
      if (ref.current) {
        ref.current.style.transform = `rotateX(${Math.sin(t * 0.7) * 6}deg) rotateY(${Math.sin(t) * 12}deg)`;
      }
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="building-stage">
      <div className="building-3d" ref={ref}>
        {/* Main tower */}
        <div className="b3d-face b3d-front" />
        <div className="b3d-face b3d-back" />
        <div className="b3d-face b3d-left" />
        <div className="b3d-face b3d-right" />
        <div className="b3d-face b3d-top" />

        {/* Window grid on front */}
        <div className="b3d-windows">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="b3d-window" style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </div>

        {/* Smaller block left */}
        <div className="b3d-block-left">
          <div className="b3d-face b3d-front" />
          <div className="b3d-face b3d-right" />
          <div className="b3d-face b3d-top" />
        </div>

        {/* Smaller block right */}
        <div className="b3d-block-right">
          <div className="b3d-face b3d-front" />
          <div className="b3d-face b3d-left" />
          <div className="b3d-face b3d-top" />
        </div>
      </div>

      {/* Ground shadow */}
      <div className="building-shadow" />

      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="login-particle"
          style={{
            left: `${10 + i * 11}%`,
            animationDelay: `${i * 0.6}s`,
            animationDuration: `${3 + i * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
};

/* ── Animated number counter ─── */
const StatCounter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = parseFloat(value);
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return (
    <div className="login-stat">
      <div className="login-stat-val">{count}{typeof value === 'string' && value.includes('%') ? '%' : '+'}</div>
      <div className="login-stat-label">{label}</div>
    </div>
  );
};

/* ── Main Login Page ─────────────────────────────── */
const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/portfolio';

  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated]);

  const handleDemoFill = () => {
    setEmail('demo@v2ventures.in');
    setPassword('demo123456');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      setSuccess(true);
      setTimeout(() => navigate(from, { replace: true }), 900);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* ── Left Panel: 3D Visual ── */}
      <div className="login-visual-panel">
        {/* Background grid */}
        <div className="login-grid-bg" />

        {/* Glow orbs */}
        <div className="login-orb login-orb-1" />
        <div className="login-orb login-orb-2" />
        <div className="login-orb login-orb-3" />

        {/* Brand */}
        <motion.div
          className="login-brand"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/" className="nav-logo" style={{ fontSize: '1.25rem' }}>
            <span className="nav-logo-dot" />
            V2 VENTURES
          </Link>
        </motion.div>

        {/* 3D Building */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="login-building-wrap"
        >
          <Building3D />
        </motion.div>

        {/* Headline */}
        <motion.div
          className="login-visual-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <div className="eyebrow" style={{ color: 'var(--accent)', borderColor: 'rgba(255,92,26,0.3)' }}>
            The Future of Real Estate Investing
          </div>
          <h2 style={{ color: 'white', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', lineHeight: 1.2, margin: '12px 0 20px' }}>
            We Build Foundations.<br />
            <span style={{ color: 'var(--accent)' }}>You Build Wealth.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, maxWidth: 380 }}>
            Join 10,000+ investors earning 12–18% annual returns on RERA-compliant construction projects.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="login-stats-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <StatCounter value={250} label="Crores AUM" />
          <div style={{ width: 1, background: 'rgba(255,255,255,0.1)', alignSelf: 'stretch' }} />
          <StatCounter value={12} label="% Avg Returns" />
          <div style={{ width: 1, background: 'rgba(255,255,255,0.1)', alignSelf: 'stretch' }} />
          <StatCounter value={500} label="Projects" />
        </motion.div>
      </div>

      {/* ── Right Panel: Form ── */}
      <div className="login-form-panel">
        {/* Back link (mobile) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: 32 }}
        >
          <Link to="/" className="btn btn-ghost btn-sm" style={{ display: 'inline-flex', paddingLeft: 0 }}>
            ← Back to Home
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="login-form-card"
        >
          {/* Tab switcher */}
          <div className="login-tabs">
            <button
              className={`login-tab ${tab === 'login' ? 'active' : ''}`}
              onClick={() => { setTab('login'); setError(''); }}
            >
              Sign In
            </button>
            <button
              className={`login-tab ${tab === 'register' ? 'active' : ''}`}
              onClick={() => { setTab('register'); setError(''); }}
            >
              Create Account
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: tab === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {tab === 'login' ? (
                <>
                  <h2 style={{ marginBottom: 8 }}>Welcome back</h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 15 }}>
                    Sign in to access your investment dashboard
                  </p>

                  {/* Demo quick-fill banner */}
                  <motion.div
                    className="demo-banner"
                    whileHover={{ scale: 1.01 }}
                    onClick={handleDemoFill}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>🚀 Try with Demo Account</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                        demo@v2ventures.in — click to auto-fill
                      </div>
                    </div>
                    <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  </motion.div>

                  <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
                    <div className="input-group">
                      <label className="input-label">Email Address</label>
                      <div style={{ position: 'relative' }}>
                        <Mail
                          size={16}
                          style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                        />
                        <input
                          type="email"
                          className="input-field"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          style={{ paddingLeft: 40 }}
                          required
                        />
                      </div>
                    </div>

                    <div className="input-group">
                      <label className="input-label">Password</label>
                      <div style={{ position: 'relative' }}>
                        <Lock
                          size={16}
                          style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                        />
                        <input
                          type={showPass ? 'text' : 'password'}
                          className="input-field"
                          placeholder="Min 6 characters"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          style={{ paddingLeft: 40, paddingRight: 44 }}
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {/* Error */}
                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="login-error"
                        >
                          <AlertCircle size={14} />
                          {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Success */}
                    <AnimatePresence>
                      {success && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="login-success"
                        >
                          <CheckCircle size={14} />
                          Login successful! Redirecting…
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="submit"
                      className="btn btn-primary btn-full btn-lg"
                      style={{ marginTop: 8 }}
                      disabled={loading || success}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? (
                        <span className="btn-spinner" />
                      ) : success ? (
                        <><CheckCircle size={18} /> Signed In!</>
                      ) : (
                        <>Sign In <ArrowRight size={18} /></>
                      )}
                    </motion.button>
                  </form>
                </>
              ) : (
                <>
                  <h2 style={{ marginBottom: 8 }}>Create Account</h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 15 }}>
                    Start your investment journey — free to join
                  </p>
                  <div className="input-group">
                    <label className="input-label">Full Name</label>
                    <input type="text" className="input-field" placeholder="Arjun Sharma" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input type="email" className="input-field" placeholder="you@example.com" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Phone Number</label>
                    <input type="tel" className="input-field" placeholder="+91 99999 00000" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Password</label>
                    <input type="password" className="input-field" placeholder="Create a strong password" />
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                    By creating an account, you agree to our Terms of Service and Privacy Policy.
                  </p>
                  <button
                    className="btn btn-primary btn-full btn-lg"
                    onClick={() => { setTab('login'); handleDemoFill(); }}
                  >
                    Create Account <ArrowRight size={18} />
                  </button>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <p style={{ marginTop: 28, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
            🔒 256-bit SSL encrypted · SEBI regulated · RBI compliant
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
