import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Header({ isOnline, lastUpdated }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d) =>
    d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

  const formatDate = (d) =>
    d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6"
    >
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Smart Energy Monitor
          </h1>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            AI-Powered Monitoring & Bill Prediction
          </p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex flex-wrap items-center gap-3 md:gap-5 w-full md:w-auto justify-between md:justify-end mt-2 md:mt-0">
        {/* Device Status */}
        <div className="flex items-center gap-2">
          <span className={`status-dot ${isOnline ? 'status-dot--online' : 'status-dot--offline'}`} />
          <span className="text-xs font-medium" style={{ color: isOnline ? 'var(--accent-green)' : 'var(--accent-red)' }}>
            {isOnline ? 'Device Online' : 'Device Offline'}
          </span>
        </div>

        {/* Cloud Status */}
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isOnline ? '#10b981' : '#ef4444'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V8a13 13 0 0 1 13 13" />
            <line x1="2" y1="20" x2="2.01" y2="20" />
          </svg>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {isOnline ? 'Cloud Connected' : 'Reconnecting...'}
          </span>
        </div>

        {/* Timestamp */}
        <div className="flex flex-col items-end">
          <span className="text-xs font-mono font-medium" style={{ color: 'var(--text-primary)' }}>
            {formatTime(time)}
          </span>
          <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            {formatDate(time)}
          </span>
        </div>
      </div>
    </motion.header>
  );
}
