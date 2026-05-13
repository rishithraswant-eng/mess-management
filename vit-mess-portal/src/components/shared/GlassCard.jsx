import React from 'react';

export default function GlassCard({ children, className = '', style = {}, glow, onClick }) {
  const glowStyle = glow === 'mint' ? { boxShadow: '0 0 24px rgba(0,229,160,0.15)' }
    : glow === 'amber' ? { boxShadow: '0 0 24px rgba(245,166,35,0.15)' }
    : glow === 'violet' ? { boxShadow: '0 0 24px rgba(124,58,237,0.15)' } : {};
  return (
    <div
      className={`glass-card ${className}`}
      style={{ ...glowStyle, ...style }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}>
      {children}
    </div>
  );
}
