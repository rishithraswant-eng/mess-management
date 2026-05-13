import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import { menuData, getAvailableDates } from '../../data/menuData';
import { getIngredients } from '../../data/ingredients';
import { getLocalSourcedPercentage } from '../../data/origins';
import { nutrition, CATEGORY_COLORS } from '../../data/nutrition';
import GlassCard from '../shared/GlassCard';
import { Utensils, Salad, Leaf } from 'lucide-react';

const QUOTES = [
  `"Let food be thy medicine and medicine be thy food." — Hippocrates`,
  `"You are what you eat, so don't be fast, cheap, easy or fake."`,
  `"A healthy diet is a solution to many of our health-care problems." — John Mackey`,
  `"Take care of your body. It's the only place you have to live." — Jim Rohn`,
  `"Eating well is a form of self-respect."`,
  `"The food you eat can be either the safest medicine or the slowest poison." — Ann Wigmore`,
  `"Your body is a reflection of your lifestyle."`,
  `"Let your food be your medicine."`,
  `"Eating is a need, eating well is an art."`,
  `"A balanced diet is a cookie in each hand." — Barbara Johnson (lighten up!)`,
  `"Good food is the foundation of genuine happiness." — Auguste Escoffier`,
  `"Every time you eat is an opportunity to nourish your body."`,
];

const DID_YOU_KNOW = [
  { title: 'Milk Power', fact: 'Milk (298 uses/mo) is the #1 ingredient in VIT mess — calcium & protein king! 🥛', icon: '🥛', color: '#7C3AED' },
  { title: 'Tamarind Tales', fact: 'Tamarind from Vellore\'s own backyard! 269 uses/month — local and legendary. 🌿', icon: '🌿', color: '#F5A623' },
  { title: 'Rice Rules', fact: '217 servings of rice a month — Cauvery delta\'s finest, sustainably sourced. 🍚', icon: '🍚', color: '#00E5A0' },
  { title: 'Dal Delight', fact: 'Toor Dal appears 141 times/month — primary protein base of South Indian mess. 🫘', icon: '🫘', color: '#22c55e' },
  { title: 'Sambar #1', fact: 'Sambar is the most-served dish at 396 times — a mess staple since day 1! 🍛', icon: '🍛', color: '#F5A623' },
  { title: 'Green Sourcing', fact: `${getLocalSourcedPercentage()}% of ingredient frequency is locally sourced! Supporting Vellore farmers. 🌱`, icon: '🌱', color: '#22c55e' },
];

const WELLNESS_CATEGORIES = ['Protein', 'Carbs', 'Fat', 'Fiber', 'Vitamins'];
const WELLNESS_COLORS = ['#00E5A0', '#F5A623', '#7C3AED', '#22c55e', '#00B4D8'];

function computeWellness(menuForDate) {
  if (!menuForDate) return [40, 60, 30, 35, 45];
  const dishes = Object.values(menuForDate).flat();
  const ingrs = dishes.flatMap(d => getIngredients(d));
  const totals = { protein: 0, carbs: 0, fat: 0, fiber: 0, vitamins: 0 };
  let count = 0;
  ingrs.forEach(ing => {
    const n = nutrition[ing.toLowerCase()];
    if (n) {
      totals.protein += n.protein;
      totals.carbs += n.carbs;
      totals.fat += n.fat;
      totals.fiber += n.fiber;
      count++;
    }
  });
  if (count === 0) return [40, 60, 30, 35, 45];
  const maxProtein = 100, maxCarbs = 250, maxFat = 80, maxFiber = 40;
  return [
    Math.min(100, Math.round((totals.protein / maxProtein) * 100)),
    Math.min(100, Math.round((totals.carbs / maxCarbs) * 100)),
    Math.min(100, Math.round((totals.fat / maxFat) * 100)),
    Math.min(100, Math.round((totals.fiber / maxFiber) * 100)),
    Math.min(100, Math.round(((count / 20) * 100))),
  ];
}

const allDates = getAvailableDates();

export default function LiveStats() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [started, setStarted] = useState(false);

  const selectedDate = allDates[allDates.length - 1];
  const currentMenu = menuData[selectedDate];
  const wellness = useMemo(() => computeWellness(currentMenu), [selectedDate]);

  // Unique dishes this month
  const thisMonth = selectedDate.slice(0, 7);
  const uniqueDishes = useMemo(() => {
    const set = new Set();
    allDates.filter(d => d.startsWith(thisMonth)).forEach(d => {
      const m = menuData[d];
      if (m) Object.values(m).flat().forEach(dish => set.add(dish));
    });
    return set.size;
  }, [thisMonth]);

  const localPct = getLocalSourcedPercentage();

  // Quote ticker
  useEffect(() => {
    const timer = setInterval(() => setQuoteIdx(i => (i + 1) % QUOTES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  // Card rotation
  useEffect(() => {
    const timer = setInterval(() => setCardIdx(i => (i + 1) % DID_YOU_KNOW.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setStarted(true);
  }, []);

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <h1 className="section-title gradient-text-amber mb-8">Live Mess Stats</h1>

      {/* Hero: Student Counter */}
      <GlassCard className="p-8 mb-6 text-center relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at center, rgba(0,229,160,0.06) 0%, transparent 70%)' }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontFamily: 'Syne, sans-serif', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12 }}>
          Total Students Enrolled
        </div>
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
          className="stat-number mb-2">
          {started ? <CountUp end={20514} duration={2.5} separator="," /> : '0'}
        </motion.div>
        
        {/* ECG line SVG */}
        <svg viewBox="0 0 300 40" style={{ width: 280, height: 40, margin: '8px auto 0' }} aria-hidden="true">
          <polyline
            points="0,20 40,20 55,5 65,35 75,20 120,20 135,3 145,37 155,20 200,20 210,8 220,32 230,20 300,20"
            fill="none" stroke="#00E5A0" strokeWidth="1.5" strokeOpacity="0.6"
            strokeDasharray="400" strokeDashoffset="0">
            <animate attributeName="stroke-dashoffset" from="400" to="0" dur="2s" fill="freeze" />
          </polyline>
        </svg>

        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 8, fontFamily: 'JetBrains Mono, monospace' }}>
          vit vellore : 2025-2026
        </div>
      </GlassCard>

      {/* Metric strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: Utensils, label: 'Meals Served Today', value: (20514 * 3), suffix: '', color: '#00E5A0', bg: 'rgba(0,229,160,0.06)' },
          { icon: Salad, label: 'Unique Dishes This Month', value: uniqueDishes, suffix: '', color: '#F5A623', bg: 'rgba(245,166,35,0.06)' },
          { icon: Leaf, label: 'Locally Sourced Ingredients', value: localPct, suffix: '%', color: '#22c55e', bg: 'rgba(34,197,94,0.06)' },
        ].map(({ icon: Icon, label, value, suffix, color, bg }) => (
          <GlassCard key={label} className="p-6 text-center" style={{ background: bg }}>
            <Icon size={24} style={{ color, margin: '0 auto 12px' }} />
            <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 32, fontWeight: 700, color }}>
              {started ? <CountUp end={value} duration={2} separator="," /> : 0}{suffix}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 6, fontFamily: 'DM Sans, sans-serif' }}>{label}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Quote ticker */}
        <GlassCard className="p-6 flex flex-col justify-center" style={{ minHeight: 140 }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
            Nutritional Wisdom
          </div>
          <AnimatePresence mode="wait">
            <motion.p key={quoteIdx}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="ticker-text"
              aria-live="polite">
              {QUOTES[quoteIdx]}
            </motion.p>
          </AnimatePresence>
          <div className="flex gap-1.5 mt-4 justify-center">
            {QUOTES.map((_, i) => (
              <button key={i} onClick={() => setQuoteIdx(i)}
                style={{ width: i === quoteIdx ? 16 : 6, height: 6, borderRadius: 3, background: i === quoteIdx ? 'var(--mint)' : 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
            ))}
          </div>
        </GlassCard>

        {/* Daily Wellness Indicator */}
        <GlassCard className="p-6">
          <div style={{ fontSize: 13, fontFamily: 'Syne', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>
            Daily Wellness Score · {selectedDate}
          </div>
          <div className="flex flex-col gap-3">
            {WELLNESS_CATEGORIES.map((cat, i) => (
              <div key={cat} className="flex items-center gap-3">
                <span style={{ fontSize: 12, fontFamily: 'DM Sans', color: 'rgba(255,255,255,0.5)', width: 52, textAlign: 'right', flexShrink: 0 }}>{cat}</span>
                <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${wellness[i]}%` }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                    style={{ height: '100%', borderRadius: 4, background: WELLNESS_COLORS[i] }} />
                </div>
                <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono', color: WELLNESS_COLORS[i], width: 28 }}>{wellness[i]}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* "Did You Know?" Cards */}
      <div className="mb-2">
        <div style={{ fontSize: 13, fontFamily: 'Syne', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.35)', marginBottom: 12 }}>
          Did You Know?
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AnimatePresence mode="wait">
            {[0, 1, 2].map((offset) => {
              const item = DID_YOU_KNOW[(cardIdx + offset) % DID_YOU_KNOW.length];
              return (
                <motion.div key={`${cardIdx}-${offset}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ delay: offset * 0.08, duration: 0.4 }}>
                  <GlassCard className="p-5" style={{ borderColor: `${item.color}25`, minHeight: 120 }}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{item.icon}</div>
                    <h3 style={{ fontSize: 14, fontFamily: 'Syne', fontWeight: 700, color: item.color, marginBottom: 6 }}>{item.title}</h3>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, fontFamily: 'DM Sans' }}>{item.fact}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
