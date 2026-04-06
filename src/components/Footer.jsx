import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="grid grid-4" style={{ gap: '3rem', marginBottom: '4rem' }}>
        {/* Brand */}
        <div className="footer-col">
          <div className="footer-brand-logo">
            <span style={{ color: 'var(--accent)' }}>V2</span> VENTURES
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.8, marginBottom: '1.5rem' }}>
            Bridging expert construction with intelligent investment.
            The next generation of wealth creation is here.
          </p>
          <div className="footer-socials">
            {[
              { Icon: Linkedin, href: '#' },
              { Icon: Twitter, href: '#' },
              { Icon: Instagram, href: '#' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} className="footer-social-btn">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h5>Quick Links</h5>
          {[
            { label: 'Home', to: '/' },
            { label: 'Invest Now', to: '/portfolio' },
            { label: 'Our Projects', to: '/projects' },
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'About Us', to: '/about' },
          ].map(({ label, to }) => (
            <Link key={label} to={to} className="footer-link">{label}</Link>
          ))}
        </div>

        {/* Legal */}
        <div className="footer-col">
          <h5>Legal</h5>
          {['Privacy Policy', 'Terms of Use', 'RERA Compliance', 'Risk Disclosure', 'Refund Policy'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h5>Contact</h5>
          {[
            { Icon: MapPin, text: '12th Floor, DLF Cyber City Phase III, Gurgaon 122002' },
            { Icon: Phone, text: '+91 999 000 1234' },
            { Icon: Mail, text: 'contact@v2ventures.in' },
          ].map(({ Icon, text }) => (
            <div key={text} className="footer-link" style={{ alignItems: 'flex-start' }}>
              <Icon size={14} style={{ color: 'var(--accent)', marginTop: 2, flexShrink: 0 }} />
              <span>{text}</span>
            </div>
          ))}

          <div style={{ marginTop: 24, padding: '16px', background: 'rgba(255,255,255,0.04)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 10, fontWeight: 600 }}>Newsletter</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                placeholder="Your email"
                style={{ flex: 1, padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'white', fontSize: 13, outline: 'none' }}
              />
              <button className="btn btn-primary btn-sm">Join</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 V2 Ventures Construction Pvt. Ltd. All rights reserved.</span>
        <span>RERA Reg No: RERA/KOL/P/2024/001453</span>
      </div>
    </div>
  </footer>
);

export default Footer;
