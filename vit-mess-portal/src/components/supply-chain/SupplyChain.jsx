import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import GlassCard from '../shared/GlassCard';
import { Truck, Leaf, IndianRupee, Package, ArrowRight } from 'lucide-react';

const nonLocalItems = [
  { name: 'Chickpeas', origin: 'Madhya Pradesh', distance: 1180, monthlyKg: 800, shelfDays: 180, region: 'Central', category: 'Legumes' },
  { name: 'Wheat Flour', origin: 'Punjab', distance: 2260, monthlyKg: 1500, shelfDays: 60, region: 'North', category: 'Grains' },
  { name: 'Urad Dal', origin: 'Madhya Pradesh', distance: 1180, monthlyKg: 400, shelfDays: 180, region: 'Central', category: 'Legumes' },
  { name: 'Kidney Beans', origin: 'Himachal Pradesh', distance: 2400, monthlyKg: 300, shelfDays: 180, region: 'North', category: 'Legumes' },
  { name: 'Sugar', origin: 'Uttar Pradesh', distance: 1620, monthlyKg: 600, shelfDays: 365, region: 'North', category: 'Beverages' },
  { name: 'Besan', origin: 'Rajasthan', distance: 1440, monthlyKg: 200, shelfDays: 180, region: 'North', category: 'Grains' },
  { name: 'Coffee Powder', origin: 'Coorg, Karnataka', distance: 290, monthlyKg: 100, shelfDays: 180, region: 'South', category: 'Beverages' },
  { name: 'Coconut Oil', origin: 'Kerala', distance: 490, monthlyKg: 250, shelfDays: 365, region: 'South', category: 'Others' },
  { name: 'Toor Dal', origin: 'Andhra Pradesh', distance: 350, monthlyKg: 900, shelfDays: 180, region: 'South', category: 'Legumes' },
];

const CO2_FACTOR = 0.27; // kg CO2 per ton-km

function calcCO2(kg, km) { return ((kg / 1000) * km * CO2_FACTOR).toFixed(1); }
function calcSavingsPct(individual, clubbed) { return Math.round(((individual - clubbed) / individual) * 100); }

export default function SupplyChain() {
  const [clubbed, setClubbe] = useState(true);

  const regions = useMemo(() => {
    const r = {};
    nonLocalItems.forEach(item => {
      if (!r[item.region]) r[item.region] = [];
      r[item.region].push(item);
    });
    return r;
  }, []);

  const chartData = useMemo(() => nonLocalItems.map(item => {
    const idvCO2 = parseFloat(calcCO2(item.monthlyKg, item.distance));
    const clubbedCO2 = parseFloat((idvCO2 * 0.62).toFixed(1));
    return {
      name: item.name.length > 10 ? item.name.slice(0, 10) + '…' : item.name,
      'Individual': idvCO2,
      'Clubbed': clubbedCO2,
    };
  }), []);

  const totalIndividualCO2 = nonLocalItems.reduce((s, i) => s + parseFloat(calcCO2(i.monthlyKg, i.distance)), 0).toFixed(1);
  const totalClubbedCO2 = (totalIndividualCO2 * 0.62).toFixed(1);
  const savingsPct = calcSavingsPct(totalIndividualCO2, totalClubbedCO2);
  const costSavings = Math.round((totalIndividualCO2 - totalClubbedCO2) * 2.5 * 1000); // ₹ estimate

  return (
    <div className="page-container" style={{ paddingTop: 24 }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="section-title" style={{ color: '#ff6b6b', marginBottom: 0 }}>Supply Chain Optimizer</h1>
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif' }}>Transport Clubbing</span>
          <button id="clubbing-toggle"
            onClick={() => setClubbe(p => !p)}
            style={{
              width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer', position: 'relative',
              background: clubbed ? 'var(--mint)' : 'rgba(255,255,255,0.12)', transition: 'background 0.2s',
            }}>
            <div style={{
              width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute',
              top: 3, left: clubbed ? 23 : 3, transition: 'left 0.2s',
            }} />
          </button>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Monthly CO₂ (Individual)', value: `${totalIndividualCO2}kg`, color: '#ef4444', icon: Truck },
          { label: 'Monthly CO₂ (Clubbed)', value: `${totalClubbedCO2}kg`, color: '#00E5A0', icon: Leaf },
          { label: 'CO₂ Saved', value: `${savingsPct}%`, color: '#7C3AED', icon: Package },
          { label: 'Est. Cost Savings', value: `₹${costSavings.toLocaleString('en-IN')}`, color: '#F5A623', icon: IndianRupee },
        ].map(({ label, value, color, icon: Icon }) => (
          <GlassCard key={label} className="p-4 text-center">
            <Icon size={20} style={{ color, margin: '0 auto 8px' }} />
            <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 20, fontWeight: 700, color }}>{value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif', marginTop: 4 }}>{label}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Bar chart */}
        <GlassCard className="p-5">
          <h3 style={{ fontSize: 13, fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            Individual vs Clubbed CO₂ (kg/month)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData} margin={{ top: 0, right: 16, left: -10, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-25} textAnchor="end" height={45} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ background: 'var(--surface2)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="Individual" fill="#ef444480" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Clubbed" fill="#00E5A080" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Region groupings */}
        <div className="flex flex-col gap-3">
          {Object.entries(regions).map(([region, items]) => (
            <GlassCard key={region} className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="badge badge-violet">{region} India</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {items.length} items · monthly consolidated shipment
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {items.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="badge" style={{ background: 'rgba(245,166,35,0.1)', color: 'var(--amber)', border: '1px solid rgba(245,166,35,0.2)', fontSize: 10 }}>{item.category}</span>
                      <span style={{ fontSize: 13 }}>{item.name}</span>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono, monospace' }}>{item.origin}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace' }}>{item.distance}km</span>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{item.monthlyKg}kg/mo</span>
                    </div>
                  </div>
                ))}
              </div>
              {clubbed && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 px-3 py-2 rounded-lg flex items-center gap-2"
                  style={{ background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.15)' }}>
                  <Truck size={14} style={{ color: 'var(--mint)' }} />
                  <span style={{ fontSize: 12, color: 'var(--mint)', fontFamily: 'DM Sans, sans-serif' }}>
                    1 consolidated shipment → saves ~38% CO₂ + ₹{Math.round(items.reduce((s, i) => s + i.monthlyKg, 0) * 0.8).toLocaleString('en-IN')} shipping cost
                  </span>
                </motion.div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
