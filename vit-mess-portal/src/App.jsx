import React, { Suspense, lazy, useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import BottomTabBar from './components/layout/BottomTabBar';
import LoadingSpinner from './components/shared/LoadingSpinner';

const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));
const DateIngredients = lazy(() => import('./components/date-menu/DateIngredients'));
const LocalTraders = lazy(() => import('./components/local-traders/LocalTraders'));
const SupplyChain = lazy(() => import('./components/supply-chain/SupplyChain'));
const SubstitutionEngine = lazy(() => import('./components/substitution/SubstitutionEngine'));
const OriginHeatmap = lazy(() => import('./components/origin-heatmap/OriginHeatmap'));
const GreenSourcing = lazy(() => import('./components/green-sourcing/GreenSourcing'));
const LiveStats = lazy(() => import('./components/live-stats/LiveStats'));

const featureComponents = {
  1: Dashboard,
  2: DateIngredients,
  3: LocalTraders,
  4: SupplyChain,
  5: SubstitutionEngine,
  6: OriginHeatmap,
  7: GreenSourcing,
  8: LiveStats,
};

export default function App() {
  const { activeFeature, setActiveFeature } = useAppStore();

  // Keyboard shortcuts 1-8
  useEffect(() => {
    const handler = (e) => {
      const n = parseInt(e.key);
      if (n >= 1 && n <= 8 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          setActiveFeature(n);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setActiveFeature]);

  const FeatureComponent = featureComponents[activeFeature];

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--base)' }}>
      <Sidebar />
      <div className="main-content flex-1">
        <TopBar />
        <Suspense fallback={<LoadingSpinner />}>
          <FeatureComponent />
        </Suspense>
      </div>
      <BottomTabBar />
    </div>
  );
}
