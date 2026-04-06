import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, PieChart, Briefcase, LayoutDashboard } from 'lucide-react';

const items = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Invest', to: '/portfolio', icon: PieChart },
  { label: 'Projects', to: '/projects', icon: Briefcase },
  { label: 'Profile', to: '/dashboard', icon: LayoutDashboard },
];

const BottomNav = () => (
  <motion.nav
    className="bottom-nav"
    initial={{ y: 100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ type: 'spring', damping: 22, stiffness: 120, delay: 0.3 }}
  >
    {items.map(({ label, to, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        {({ isActive }) => (
          <>
            <AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="bottom-pill"
                  className="bottom-nav-pill"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </AnimatePresence>
            <motion.div
              className="nav-icon"
              animate={{ scale: isActive ? 1.1 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
            </motion.div>
            <span style={{ position: 'relative', zIndex: 2, fontSize: 9 }}>{label}</span>
          </>
        )}
      </NavLink>
    ))}
  </motion.nav>
);

export default BottomNav;
