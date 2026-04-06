import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowDownRight, Wallet, ArrowRight, RefreshCcw } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Filler, Tooltip, Legend,
} from 'chart.js';

import { userPortfolio } from '../data/portfolio';
import { investmentPlans } from '../data/projects';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const TIMEFRAMES = ['1M', '3M', '6M', '1Y', 'ALL'];

const chartDataByFrame = {
  '1M': { labels: ['Apr 1','Apr 7','Apr 14','Apr 21','Apr 28'], data: [212000,220000,228000,237000,245000] },
  '3M': { labels: ['Feb','Mar','Apr'], data: [195000,218000,245000] },
  '6M': { labels: ['Nov','Dec','Jan','Feb','Mar','Apr'], data: [170000,182000,195000,210000,230000,245000] },
  '1Y': { labels: ['Apr','Jun','Aug','Oct','Dec','Feb','Apr'], data: [140000,158000,172000,190000,210000,228000,245000] },
  'ALL': { labels: ['2022','2023','2024','Apr 25'], data: [50000,95000,168000,245000] },
};

const Portfolio = () => {
  const [liveValue, setLiveValue] = useState(userPortfolio.summary.totalValue);
  const [liveChange, setLiveChange] = useState(userPortfolio.summary.returnsPercentage);
  const [activeTab, setActiveTab] = useState('6M');

  useEffect(() => {
    const id = setInterval(() => {
      setLiveValue(v => v + (Math.random() * 40 - 12));
      setLiveChange(v => +(v + (Math.random() * 0.02 - 0.005)).toFixed(2));
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const frame = chartDataByFrame[activeTab];
  const chartData = {
    labels: frame.labels,
    datasets: [{
      fill: true,
      label: 'Portfolio Value (₹)',
      data: frame.data,
      borderColor: '#FF5C1A',
      backgroundColor: (ctx) => {
        const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 320);
        g.addColorStop(0, 'rgba(255,92,26,0.25)');
        g.addColorStop(1, 'rgba(255,92,26,0)');
        return g;
      },
      tension: 0.45,
      pointRadius: 4,
      pointBackgroundColor: '#FF5C1A',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      borderWidth: 2.5,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#0D0D0D',
        titleColor: 'rgba(255,255,255,0.6)',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: (ctx) => ` ₹${ctx.parsed.y.toLocaleString('en-IN')}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#A0A0A0', font: { size: 12 } },
      },
      y: {
        grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
        border: { display: false },
        ticks: {
          color: '#A0A0A0',
          font: { size: 12, family: 'JetBrains Mono' },
          callback: v => '₹' + (v / 1000).toFixed(0) + 'k',
        },
      },
    },
    interaction: { mode: 'nearest', axis: 'x', intersect: false },
  };

  return (
    <div className="portfolio-page container">
      {/* ── Hero Header ── */}
      <section className="portfolio-hero">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow">My Portfolio</div>

          <div className="portfolio-value-display">
            <motion.span
              className="value-number"
              key={Math.floor(liveValue)}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
            >
              ₹{Math.round(liveValue).toLocaleString('en-IN')}
            </motion.span>
            <span className="value-change up">
              <TrendingUp size={14} />
              +{liveChange.toFixed(2)}%
            </span>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Total portfolio valuation · Updated live
          </p>

          <div className="portfolio-meta-grid">
            <div className="p-meta-item">
              <div className="p-meta-label">Invested</div>
              <div className="p-meta-value">₹{userPortfolio.summary.investedAmount.toLocaleString('en-IN')}</div>
            </div>
            <div className="p-meta-item">
              <div className="p-meta-label">Returns</div>
              <div className="p-meta-value" style={{ color: 'var(--success)' }}>
                +₹{userPortfolio.summary.returns.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="p-meta-item">
              <div className="p-meta-label">XIRR</div>
              <div className="p-meta-value" style={{ color: 'var(--accent)' }}>18.4%</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Main Layout ── */}
      <div className="portfolio-layout">
        {/* Left column */}
        <div>
          {/* Chart */}
          <motion.div
            className="chart-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="chart-header">
              <h3 style={{ fontSize: '1.15rem' }}>Portfolio Growth</h3>
              <div className="timeframe-tabs">
                {TIMEFRAMES.map(tf => (
                  <button
                    key={tf}
                    className={`tab-btn ${activeTab === tf ? 'active' : ''}`}
                    onClick={() => setActiveTab(tf)}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', height: 300, width: '100%' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </motion.div>

          {/* Holdings Table */}
          <motion.div
            className="chart-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="chart-header">
              <h3 style={{ fontSize: '1.15rem' }}>Current Holdings</h3>
              <button className="btn btn-ghost btn-sm" style={{ gap: 6 }}>
                <RefreshCcw size={14} /> Refresh
              </button>
            </div>
            <div className="scroll-x">
              <table className="holdings-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Plan</th>
                    <th>Invested</th>
                    <th>Current Value</th>
                    <th>Returns</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {userPortfolio.holdings.map((h) => (
                    <tr key={h.id}>
                      <td style={{ fontWeight: 700 }}>{h.projectName}</td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{h.planType}</td>
                      <td style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                        ₹{h.investedAmount.toLocaleString('en-IN')}
                      </td>
                      <td style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                        ₹{h.currentValue.toLocaleString('en-IN')}
                      </td>
                      <td style={{ color: 'var(--success)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                        +₹{h.returns.toLocaleString('en-IN')}
                      </td>
                      <td><span className="badge badge-success">Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div>
          {/* Quick Invest Plans */}
          <motion.div
            className="sidebar-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Investment Plans</h3>
            {investmentPlans.map((plan) => (
              <div key={plan.id} className="plan-card">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{plan.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{plan.duration}</div>
                  <div className="plan-return">{plan.returns}%</div>
                </div>
                <button className="btn btn-primary btn-sm">Invest</button>
              </div>
            ))}
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            className="sidebar-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: '1rem' }}>Recent Activity</h3>
              <button className="btn btn-ghost btn-sm">View All</button>
            </div>

            {userPortfolio.history.map((tx) => (
              <div key={tx.id} className="activity-item">
                <div className="activity-icon">
                  {tx.type === 'Withdrawal' ? <ArrowDownRight size={18} /> : <Wallet size={18} />}
                </div>
                <div className="activity-label">
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{tx.type}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{tx.date}</div>
                </div>
                <div className="activity-amount" style={{ color: tx.type === 'Withdrawal' ? 'var(--error)' : 'var(--success)' }}>
                  {tx.type === 'Withdrawal' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Withdraw Card */}
          <motion.div
            className="sidebar-card"
            style={{ background: 'var(--brand-dark)', border: 'none' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Available to Withdraw
            </div>
            <div style={{ fontSize: 'clamp(1.25rem, 5vw, 1.75rem)', fontWeight: 900, fontFamily: 'JetBrains Mono, monospace', color: 'white', margin: '8px 0 16px' }}>
              ₹33,000
            </div>
            <button className="btn btn-primary btn-full">
              Withdraw Funds <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
