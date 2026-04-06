import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

const FILTERS = ['All', 'In Progress', 'Upcoming', 'Completed'];

const statusColor = {
  'In Progress': 'badge-accent',
  'Upcoming': 'badge-dark',
  'Completed': 'badge-success',
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.status === filter);

  return (
    <div style={{ paddingBottom: 60 }}>
      {/* ── Hero ── */}
      <section className="projects-hero-section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="eyebrow">Our Portfolio</div>
            <h1 style={{ marginBottom: '1rem' }}>Investment Opportunities</h1>
            <p style={{ maxWidth: 600, margin: '0 auto', fontSize: '1.125rem' }}>
              Explore our curated list of high-yield construction projects. Every project is
              RERA-registered and independently audited before opening to investors.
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
              <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Filter</span>
            </div>
            <div className="filter-chips">
              {FILTERS.map(f => (
                <button
                  key={f}
                  className={`filter-chip ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Cards Grid ── */}
      <div className="container">
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                className="project-card"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
              >
                {/* Image */}
                <div className="project-img-wrap">
                  <img src={project.image} alt={project.name} />
                  <div className="project-img-overlay" />
                  <div className="project-status-badge">
                    <span className={`badge ${statusColor[project.status] || 'badge-dark'}`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="project-body">
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{project.name}</h3>
                  <div className="project-location">
                    <MapPin size={12} /> {project.location}
                  </div>

                  <div className="project-returns-row">
                    <div>
                      <div className="project-meta-label">Annual Returns</div>
                      <div className="project-meta-value">{project.returns}%</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="project-meta-label">Min. Investment</div>
                      <div className="project-meta-value dark" style={{ fontSize: '1.15rem' }}>
                        ₹{project.minInvestment.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {project.progress > 0 && (
                    <div className="project-progress-section">
                      <div className="progress-label">
                        <span>Construction Progress</span>
                        <span style={{ color: 'var(--accent)' }}>{project.progress}%</span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="project-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => setSelected(project)}>
                      Details
                    </button>
                    <button className="btn btn-primary btn-sm">
                      Invest Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <p>No projects match this filter.</p>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ y: 60, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 28, stiffness: 200 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelected(null)}>
                <X size={18} />
              </button>

              <div className="modal-grid">
                <div className="modal-img-section">
                  <img src={selected.image} alt={selected.name} />
                </div>

                <div className="modal-content-section">
                  <span className={`badge ${statusColor[selected.status] || 'badge-dark'}`} style={{ marginBottom: 12 }}>
                    {selected.status}
                  </span>
                  <h2 style={{ marginBottom: 4 }}>{selected.name}</h2>
                  <div className="project-location" style={{ marginBottom: 14 }}>
                    <MapPin size={14} /> {selected.location}
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.8 }}>{selected.description}</p>

                  <div className="modal-specs-grid">
                    {[
                      { label: 'Area', value: selected.specs.area },
                      { label: 'Units', value: selected.specs.units },
                      { label: 'Completion', value: selected.expectedCompletion },
                    ].map(s => (
                      <div key={s.label} className="spec-item">
                        <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 4 }}>
                          {s.label}
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 14 }}>{s.value}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 0', borderTop: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700 }}>Annual Returns</div>
                      <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent)' }}>{selected.returns}%</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700 }}>Min. Investment</div>
                      <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'JetBrains Mono, monospace' }}>
                        ₹{selected.minInvestment.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  <button className="btn btn-primary btn-full btn-lg">
                    Invest in This Project <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
