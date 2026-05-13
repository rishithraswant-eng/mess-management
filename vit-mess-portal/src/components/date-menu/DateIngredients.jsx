import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, LineChart, Line, CartesianGrid } from 'recharts';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip as CJTooltip, Legend } from 'chart.js';
import { menuData, getMonthDates } from '../../data/menuData';
import { ingredients, getIngredients } from '../../data/ingredients';
import { useAppStore } from '../../store/useAppStore';
import GlassCard from '../shared/GlassCard';
import MealColumn from '../shared/MealColumn';
import { format } from 'date-fns';
import { ChevronDown, ChevronRight, AlertTriangle } from 'lucide-react';

ChartJS.register(ArcElement, CJTooltip, Legend);

const CATEGORY_COLORS = {
  Grains: '#F5A623', Dairy: '#00B4D8', Legumes: '#7C3AED',
  Vegetables: '#22c55e', Beverages: '#f59e0b', Spices: '#ef4444', Others: '#6b7280',
};
const categorize = (ing) => {
  const i = ing.toLowerCase();
  if (['rice', 'wheat flour', 'semolina', 'maida', 'bread', 'ragi', 'jowar', 'flattened rice', 'rice flour', 'urad dal flour'].some(x => i.includes(x))) return 'Grains';
  if (['milk', 'curd', 'butter', 'cream', 'paneer', 'cheese', 'ghee', 'milk powder'].some(x => i.includes(x))) return 'Dairy';
  if (['dal', 'lentil', 'toor', 'moong', 'chickpea', 'kidney bean', 'black lentil', 'urad', 'besan', 'groundnut'].some(x => i.includes(x))) return 'Legumes';
  if (['tomato', 'onion', 'potato', 'carrot', 'peas', 'beans', 'vegetable', 'spinach', 'cauliflower', 'okra', 'brinjal', 'tamarind', 'coconut', 'mango', 'banana'].some(x => i.includes(x))) return 'Vegetables';
  if (['coffee', 'tea', 'water', 'sugar', 'jaggery', 'rose water'].some(x => i.includes(x))) return 'Beverages';
  if (['spice', 'pepper', 'cumin', 'turmeric', 'chili', 'ginger', 'garlic', 'mustard', 'cardamom', 'sambar powder', 'salt', 'vinegar'].some(x => i.includes(x))) return 'Spices';
  return 'Others';
};

function computeIngredientFrequency(dates) {
  const freq = {};
  const dishMap = {};
  dates.forEach(date => {
    const dayMenu = menuData[date];
    if (!dayMenu) return;
    Object.values(dayMenu).flat().forEach(dish => {
      getIngredients(dish).forEach(ing => {
        freq[ing] = (freq[ing] || 0) + 1;
        if (!dishMap[ing]) dishMap[ing] = new Set();
        dishMap[ing].add(dish);
      });
    });
  });
  return Object.entries(freq)
    .sort(([, a], [, b]) => b - a)
    .map(([name, count]) => ({ name, count, category: categorize(name), dishes: [...(dishMap[name] || [])] }));
}

const mealColors = { Breakfast: '#F5A623', Lunch: '#00E5A0', Snacks: '#F59E0B', Dinner: '#7C3AED' };

export default function DateIngredients() {
  const { selectedDate, setSelectedDate } = useAppStore();
  const [viewMode, setViewMode] = useState('day'); // 'day' | 'month'
  const [openMeals, setOpenMeals] = useState({});

  const currentMenu = menuData[selectedDate];
  const month = selectedDate.slice(0, 7);
  const monthDates = getMonthDates(month);

  const dayIngredients = useMemo(() => computeIngredientFrequency([selectedDate]), [selectedDate]);
  const monthIngredients = useMemo(() => computeIngredientFrequency(monthDates), [monthDates]);

  const ingr = viewMode === 'day' ? dayIngredients : monthIngredients;
  const top15 = ingr.slice(0, 15);

  // Category doughnut
  const catCounts = useMemo(() => {
    const cats = {};
    ingr.forEach(({ category, count }) => { cats[category] = (cats[category] || 0) + count; });
    return cats;
  }, [ingr]);

  const doughnutData = {
    labels: Object.keys(catCounts),
    datasets: [{
      data: Object.values(catCounts),
      backgroundColor: Object.keys(catCounts).map(k => CATEGORY_COLORS[k] || '#6b7280'),
      borderColor: 'rgba(255,255,255,0.05)',
      borderWidth: 2,
    }],
  };

  // Radar for monthly
  const radarData = Object.entries(CATEGORY_COLORS).map(([cat]) => ({
    category: cat.slice(0, 5),
    value: catCounts[cat] || 0,
  }));

  const toggleMeal = (meal) => setOpenMeals(p => ({ ...p, [meal]: !p[meal] }));

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="section-title mb-0 gradient-text">Ingredient Breakdown</h1>
        <div className="flex gap-2">
          {['day', 'month'].map(m => (
            <button key={m} id={`ingredient-view-${m}`}
              onClick={() => setViewMode(m)}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                background: viewMode === m ? 'var(--mint)' : 'rgba(255,255,255,0.06)',
                color: viewMode === m ? 'var(--base)' : 'rgba(255,255,255,0.6)',
                border: 'none', cursor: 'pointer', fontFamily: 'Syne, sans-serif',
              }}>
              {m === 'day' ? 'Today' : `${format(new Date(month + '-01'), 'MMMM')}`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* LEFT: Menu + Accordion */}
        <div className="flex flex-col gap-4">
          <GlassCard className="p-5">
            <h2 style={{ fontSize: 14, fontFamily: 'Syne, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>
              {format(new Date(selectedDate + 'T00:00:00'), 'EEEE, MMM d')} Menu
            </h2>
            {currentMenu && Object.entries(currentMenu).map(([meal, dishes]) => (
              <div key={meal} className="mb-3">
                <button id={`accordion-${meal}`}
                  onClick={() => toggleMeal(meal)}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: mealColors[meal] }} />
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13 }}>{meal}</span>
                    <span className="badge" style={{ background: `${mealColors[meal]}15`, color: mealColors[meal], border: `1px solid ${mealColors[meal]}30`, fontSize: 10 }}>{dishes.length}</span>
                  </div>
                  {openMeals[meal] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {openMeals[meal] && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="flex flex-wrap gap-2 px-3 pt-2">
                    {dishes.map((d, i) => (
                      <span key={i} className="dish-chip" style={{ fontSize: 12 }}>
                        {!ingredients[d] && <AlertTriangle size={11} style={{ color: 'var(--amber)' }} />} {d}
                      </span>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </GlassCard>
        </div>

        {/* RIGHT: Analysis */}
        <div className="flex flex-col gap-4">
          {/* Bar chart */}
          <GlassCard className="p-5">
            <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
              Top Ingredients by Frequency
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={top15} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <XAxis type="number" tick={{ fontSize: 10 }} />
                <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: 'var(--surface2)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }}
                  formatter={(v, n, { payload }) => [v, `${payload.category}`]} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}
                  fill="url(#barGrad)" />
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#00E5A0" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Doughnut */}
          <GlassCard className="p-5">
            <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
              Category Distribution · {ingr.length} unique ingredients
            </h3>
            <div style={{ maxWidth: 220, margin: '0 auto' }}>
              <Doughnut
                data={doughnutData}
                options={{
                  plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.6)', font: { family: 'DM Sans', size: 11 }, boxWidth: 12 } } },
                  cutout: '65%',
                }}
              />
            </div>
          </GlassCard>

          {/* Monthly Radar */}
          {viewMode === 'month' && (
            <GlassCard className="p-5">
              <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                Category Radar · {format(new Date(month + '-01'), 'MMMM yyyy')}
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <Radar dataKey="value" stroke="#00E5A0" fill="#00E5A0" fillOpacity={0.15} />
                </RadarChart>
              </ResponsiveContainer>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
