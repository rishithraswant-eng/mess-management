import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import CountUp from 'react-countup';
import { menuData } from '../../data/menuData';

const featureNames = {
  1: 'Daily Menu Dashboard',
  2: 'Ingredient Breakdown',
  3: 'Local Wholesale Traders',
  4: 'Supply Chain Optimizer',
  5: 'Substitution Engine',
  6: 'Origin Heatmap',
  7: 'Green Sourcing',
  8: 'Live Stats',
};

export default function TopBar() {
  const { activeFeature, setActiveFeature } = useAppStore();
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <header className="top-bar" role="banner">
      {/* Date */}
      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace' }}>
        {dateStr}
      </span>

      <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)' }} />

      {/* Feature name */}
      <span style={{ fontSize: 14, fontFamily: 'Syne, sans-serif', fontWeight: 600, color: 'var(--mint)' }}>
        {featureNames[activeFeature]}
      </span>

      <div className="flex-1" />

      {/* Student counter */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
        style={{ background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.15)' }}>
        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--mint)' }} />
        <span style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'var(--mint)' }}>
          <CountUp end={20514} duration={2} separator="," />
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}> students</span>
        </span>
      </div>

      {/* Today's menu quick peek */}
      <button
        id="topbar-today-menu-btn"
        aria-label="Go to Today's Menu"
        onClick={() => setActiveFeature(1)}
        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{ background: 'var(--mint)', color: 'var(--base)', fontFamily: 'Syne, sans-serif', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
        Today's Menu
      </button>
    </header>
  );
}
