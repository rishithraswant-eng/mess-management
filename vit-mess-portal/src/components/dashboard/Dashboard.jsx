import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { menuData, getClosestDate, getAvailableDates } from '../../data/menuData';
import { useAppStore } from '../../store/useAppStore';
import MealColumn from '../shared/MealColumn';
import GlassCard from '../shared/GlassCard';
import { Sun, Moon, Sunset } from 'lucide-react';
import 'react-day-picker/dist/style.css';

const mealColors = {
  Breakfast: '#F5A623',
  Lunch: '#00E5A0',
  Snacks: '#F59E0B',
  Dinner: '#7C3AED',
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good Morning!', icon: Sun, color: '#F5A623' };
  if (h < 17) return { text: 'Good Afternoon!', icon: Sunset, color: '#00E5A0' };
  return { text: 'Good Evening!', icon: Moon, color: '#7C3AED' };
}

const availableDates = getAvailableDates();

/**
 * CalendarPortal — renders the DayPicker into document.body via createPortal
 * with position:fixed so it is NEVER clipped by overflow:hidden parents.
 * It auto-positions below the anchor button and closes on outside click.
 */
function CalendarPortal({ anchorRef, selected, onSelect, onClose }) {
  const [pos, setPos] = useState({ top: 0, right: 0 });

  // Calculate position relative to the anchor button
  useEffect(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 8,
      right: window.innerWidth - rect.right,
    });
  }, [anchorRef]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (anchorRef.current?.contains(e.target)) return;
      const cal = document.getElementById('floating-calendar');
      if (cal?.contains(e.target)) return;
      onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [anchorRef, onClose]);

  return createPortal(
    <motion.div
      id="floating-calendar"
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: pos.top,
        right: pos.right,
        zIndex: 99999,
        background: 'rgba(12, 18, 30, 0.98)',
        border: '1px solid rgba(0,229,160,0.2)',
        borderRadius: 16,
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        boxShadow: '0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04)',
        padding: '8px 4px',
      }}>
      <DayPicker
        mode="single"
        selected={selected}
        defaultMonth={selected}
        onSelect={(d) => {
          if (!d) return;
          const iso = format(d, 'yyyy-MM-dd');
          onSelect(getClosestDate(iso));
          onClose();
        }}
        fromDate={new Date(availableDates[0])}
        toDate={new Date(availableDates[availableDates.length - 1])}
        modifiers={{ hasMenu: availableDates.map(d => new Date(d + 'T00:00:00')) }}
        modifiersStyles={{
          hasMenu: { fontWeight: 700, color: 'var(--mint)', textDecoration: 'underline', textUnderlineOffset: 3 },
        }}
        styles={{
          root: { fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.85)', margin: 0 },
          caption: { color: 'rgba(255,255,255,0.9)' },
          nav_button: { color: 'rgba(255,255,255,0.6)' },
          day: { borderRadius: 8 },
        }}
      />
    </motion.div>,
    document.body
  );
}

export default function Dashboard() {
  const { selectedDate, setSelectedDate } = useAppStore();
  const [showCalendar, setShowCalendar] = useState(false);
  const btnRef = useRef(null);

  const [floatingEmojis] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: ['🍛', '🥛', '☕', '🫓', '🍚', '🥗', '🍲', '🥘', '🫕'][i % 9],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 14 + Math.random() * 20,
      delay: Math.random() * 4,
      duration: 4 + Math.random() * 4,
    }))
  );

  const greeting = getGreeting();
  const GreetIcon = greeting.icon;
  const currentMenu = menuData[selectedDate];
  const selectedDateObj = new Date(selectedDate + 'T00:00:00');

  return (
    <div className="page-container" style={{ paddingTop: 32 }}>
      {/* Hero — overflow:hidden kept for emoji clipping; date picker rendered outside via portal */}
      <div
        className="hero-section animated-mesh rounded-2xl p-8 mb-8 relative overflow-hidden"
        style={{ minHeight: 200 }}>
        {/* Floating emojis */}
        {floatingEmojis.map((e) => (
          <motion.span
            key={e.id}
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', left: `${e.x}%`, top: `${e.y}%`,
              fontSize: e.size, opacity: 0.25, pointerEvents: 'none', userSelect: 'none',
            }}>
            {e.emoji}
          </motion.span>
        ))}

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Greeting */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <GreetIcon size={28} color={greeting.color} />
              </motion.div>
              <h1 className="text-4xl font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                <span style={{ color: greeting.color }}>{greeting.text}</span>
              </h1>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15 }}>
              {format(selectedDateObj, 'EEEE, MMMM d, yyyy')} · VIT Vellore Mess
            </p>
          </div>

          {/* Date picker trigger button — the portal anchors to this element */}
          <button
            ref={btnRef}
            id="dashboard-date-picker-btn"
            aria-label="Open date picker"
            aria-expanded={showCalendar}
            onClick={() => setShowCalendar(s => !s)}
            style={{
              padding: '8px 16px',
              borderRadius: 12,
              background: showCalendar ? 'rgba(0,229,160,0.2)' : 'rgba(0,229,160,0.10)',
              border: '1px solid rgba(0,229,160,0.35)',
              color: 'var(--mint)',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 0.2s',
            }}>
            📅 {format(selectedDateObj, 'MMM d, yyyy')}
          </button>
        </div>
      </div>

      {/* Calendar portal — appended to <body>, never caught by overflow:hidden */}
      <AnimatePresence>
        {showCalendar && (
          <CalendarPortal
            anchorRef={btnRef}
            selected={selectedDateObj}
            onSelect={setSelectedDate}
            onClose={() => setShowCalendar(false)}
          />
        )}
      </AnimatePresence>

      {/* Meal Columns */}
      {currentMenu ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map((meal, i) => (
            <MealColumn
              key={meal}
              title={meal}
              dishes={currentMenu[meal] || []}
              color={mealColors[meal]}
              delay={i * 0.1}
            />
          ))}
        </div>
      ) : (
        <GlassCard className="p-12 text-center">
          <div style={{ fontSize: 64, marginBottom: 16 }}>🍽️</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, marginBottom: 8 }}>No menu recorded</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
            No menu data for {format(selectedDateObj, 'MMMM d, yyyy')}.<br />
            Showing closest available date.
          </p>
        </GlassCard>
      )}

      {/* Quick stats strip */}
      {currentMenu && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map((meal) => (
            <GlassCard key={meal} className="p-4 text-center">
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 28, fontWeight: 700, color: mealColors[meal] }}>
                {(currentMenu[meal] || []).length}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif', marginTop: 4 }}>
                {meal} items
              </div>
            </GlassCard>
          ))}
        </motion.div>
      )}
    </div>
  );
}
