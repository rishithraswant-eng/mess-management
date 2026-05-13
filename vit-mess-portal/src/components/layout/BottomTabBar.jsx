import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { LayoutDashboard, Calendar, MapPin, Truck, Shuffle, Globe, Leaf, Activity } from 'lucide-react';

const tabs = [
  { id: 1, icon: LayoutDashboard, label: 'Menu' },
  { id: 2, icon: Calendar, label: 'Ingredients' },
  { id: 3, icon: MapPin, label: 'Traders' },
  { id: 4, icon: Truck, label: 'Supply' },
  { id: 5, icon: Shuffle, label: 'Subs' },
  { id: 6, icon: Globe, label: 'Origins' },
  { id: 7, icon: Leaf, label: 'Green' },
  { id: 8, icon: Activity, label: 'Stats' },
];

export default function BottomTabBar() {
  const { activeFeature, setActiveFeature } = useAppStore();
  return (
    <nav className="bottom-tab-bar" role="navigation" aria-label="Mobile navigation">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          id={`mobile-tab-${id}`}
          aria-label={label}
          aria-pressed={activeFeature === id}
          onClick={() => setActiveFeature(id)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: activeFeature === id ? 'var(--mint)' : 'rgba(255,255,255,0.4)',
            padding: '4px 8px', borderRadius: 8, transition: 'color 0.2s',
            fontSize: 10, fontFamily: 'DM Sans, sans-serif',
          }}>
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
