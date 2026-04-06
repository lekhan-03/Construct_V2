import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import './styles/globals.css';
import './styles/App.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './features/auth/ProtectedRoute';

import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import DiscoveryPage from './pages/DiscoveryPage';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import PropertyDetailPage from './pages/PropertyDetailPage';

import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';

const PageWrap = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const AppCore = () => {
  const loc = useLocation();
  const isLoginPage = loc.pathname === '/login';

  return (
    <>
      {!isLoginPage && <Navbar />}
      <main className={isLoginPage ? '' : 'main-content'}>
        <AnimatePresence mode="wait">
          <Routes key={loc.pathname} location={loc}>
            {/* Public routes */}
            <Route path="/" element={<PageWrap><Home /></PageWrap>} />
            <Route path="/projects" element={<PageWrap><DiscoveryPage /></PageWrap>} />
            <Route path="/projects/:id" element={<PageWrap><PropertyDetailPage /></PageWrap>} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes */}
            <Route
              path="/portfolio"
              element={
                <ProtectedRoute>
                  <PageWrap><Portfolio /></PageWrap>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <PageWrap><Dashboard /></PageWrap>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      {!isLoginPage && <BottomNav />}
      {!isLoginPage && <Footer />}
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <AppCore />
        </div>
      </Router>
    </AuthProvider>
  );
}
