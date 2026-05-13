# Product Requirements Document
## VIT Vellore Mess Management & Sustainability Portal
### Version 1.0 | April 2026

---

## 1. Executive Summary

The VIT Vellore Mess Management & Sustainability Portal is a data-driven, fully static front-end web application serving 20,514 students, mess administrators, procurement officers, and sustainability coordinators at Vellore Institute of Technology. The portal transforms raw mess menu data and ingredient databases into a visually rich, interactive platform covering daily menu browsing, ingredient analytics, local sourcing maps, supply chain optimization, and carbon sustainability reporting — all without any backend server.

---

## 2. Goals & Success Criteria

| Goal | Success Metric |
|---|---|
| Daily menu visibility | Students can view today's full menu in < 2 seconds |
| Ingredient transparency | 100% of dishes mapped to core ingredients (excl. "varies") |
| Local sourcing awareness | Local trader map loads within 1s on desktop |
| Carbon impact visibility | Monthly CO₂ scorecard visible on Feature 7 |
| Performance | Initial bundle < 350KB gzipped; full site < 1.5MB gzipped |
| Accessibility | WCAG AA: ≥ 4.5:1 contrast ratio, full keyboard navigation |
| Responsiveness | Fully functional on mobile (360px+), tablet (768px+), desktop (1024px+) |

---

## 3. Target Users

**Primary Users**
- Students (20,514) — Daily menu browsing, nutritional info, mood feedback
- Mess Administrators — Ingredient frequency analysis, substitution planning
- Procurement Officers — Trader directory, transport clubbing, cost analysis

**Secondary Users**
- Sustainability Coordinators — Carbon scorecard, green sourcing recommendations
- Nutritionists — Daily wellness scoring, monthly ingredient radar

---

## 4. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 (custom config) |
| State Management | Zustand |
| Routing | React Router v6 (hash-based, static hosting) |
| Animation (Primary) | Framer Motion 11 |
| Animation (Scroll) | GSAP 3 + ScrollTrigger |
| Animation (Physics) | React Spring |
| Animation (Lottie) | lottie-react |
| Particle Effects | tsParticles |
| Data Viz | Recharts 2, Chart.js 4 + react-chartjs-2, D3.js v7 |
| Maps | React-Leaflet 4 + Leaflet 1.9 (CartoDB Dark Matter tiles) |
| UI Components | Headless UI, Radix UI, react-day-picker, react-countup, react-circular-progressbar, react-to-print |
| Fonts | Syne (display), DM Sans (body), JetBrains Mono (data) |
| Icons | Lucide React |
| Code Splitting | React.lazy + Suspense (per feature) |
| Deployment | Netlify / Vercel / GitHub Pages (fully static) |

---

## 5. Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| Base Background | `#0A0E1A` | Page background |
| Surface 1 | `#0F1623` | Card backgrounds |
| Surface 2 | `#141B2D` | Layered surfaces |
| Glass Card | `rgba(255,255,255,0.04)` | Glassmorphism cards |
| Glass Border | `rgba(255,255,255,0.08)` | Card borders |
| Accent Mint | `#00E5A0` | Primary interactive, highlights |
| Accent Amber | `#F5A623` | Warnings, food icons, labels |
| Accent Violet | `#7C3AED` | Sustainability features |

### Typography

| Role | Font | Weights |
|---|---|---|
| Display / Headings | Syne | 400, 600, 700, 800 |
| Body | DM Sans | 300, 400, 500 |
| Data / Monospace | JetBrains Mono | 400, 500 |

### Glassmorphism Card Standard
```
background: rgba(255,255,255,0.04)
border: 1px solid rgba(255,255,255,0.08)
backdrop-filter: blur(20px)
border-radius: 16px
```

---

## 6. Navigation Architecture

- **Desktop:** Fixed left sidebar (64px wide) with 8 feature icons + VIT logo (top) + user avatar (bottom). Framer Motion tooltip on hover.
- **Mobile:** Bottom tab bar (8 tabs)
- **Tablet:** Sidebar collapses to icon-only mode
- **Top Bar (persistent):** Current date + day | Active feature name | Mini live student counter | "Today's Menu" quick-peek button
- **Page transitions:** AnimatePresence slide-up + fade (0.4s, ease: [0.22, 1, 0.36, 1])
- **Keyboard shortcuts:** Keys 1–8 jump to the corresponding feature

---

## 7. Feature Specifications

---

### Feature 1 — Daily Menu Dashboard (Landing Page)

**Component:** `src/components/dashboard/Dashboard.jsx`

**Purpose:** Show the complete menu for today (or closest available date) as the primary landing experience.

**UI Layout:**
- Hero section: Large date display, time-based animated greeting (morning/afternoon/evening), tsParticles background with floating food emoji particles (🍛🥛☕🫓)
- Three animated glass card columns: Breakfast | Lunch + Snacks | Dinner
- Each dish rendered as a pill-chip; hover reveals core ingredients via Headless UI Popover tooltip
- Calendar date picker (react-day-picker, dark-themed) in top-right; mint highlights on dates with data; "No menu recorded" Lottie empty-state for unavailable dates

**Animation Specs:**
- Column stagger: 0.1s delay each; initial `{opacity:0, y:40}` → animate `{opacity:1, y:0}`
- Dish chips: spring animation (stiffness: 300, damping: 24)
- Column hover: scale 1.02 + mint `box-shadow` glow
- Hero: Lottie steaming bowl loop (60fps); animated CSS gradient mesh background (8s hue shift cycle)

**Data Flow:** `menuData[selectedDate]` → `{ Breakfast: [], Lunch: [], Snacks: [], Dinner: [] }` → `MealColumn` components

---

### Feature 2 — Date-Specific Menu + Ingredient Breakdown

**Component:** `src/components/date-menu/DateIngredients.jsx`

**Purpose:** Full ingredient breakdown for any selected date, with daily and monthly views.

**UI Layout:**
- Shared date picker (React Context state shared with Feature 1)
- Split layout: Left — day's full menu; Right — ingredient analysis panel

**Ingredient Analysis Panel:**
1. **Ingredient Frequency Bar Chart** (Recharts HorizontalBarChart): mint-to-violet gradient bars, tooltip shows dishes using each ingredient
2. **Category Doughnut** (Chart.js): 7 categories (Grains, Dairy, Legumes, Vegetables, Beverages, Spices, Others); center shows unique ingredient count via react-countup
3. **Dish → Ingredient Mapping Table:** Collapsible accordion per meal type; amber ⚠ badge for "core ingredients vary" dishes

**Monthly Toggle View:**
- Sortable table: Ingredient | Count | Category | Source Type
- Radar chart (Recharts RadarChart): ingredient category distribution across month
- Line chart: top 5 ingredient usage trends by date

---

### Feature 3 — Local Wholesale Traders (Vellore Region)

**Component:** `src/components/local-traders/LocalTraders.jsx`

**Purpose:** Map and directory of local wholesale traders for high-frequency, locally sourceable ingredients.

**Locally Sourceable Items:** Milk & dairy, Tamarind, Tomato, Coconut, Rice, Tea leaves, Lentils/Toor Dal (partial), Mixed vegetables

**Trader Data Schema:**
```
id | name | type (cooperative/wholesale/farmer-collective)
address | lat | lng | supplies[] | contact
certifications[] | priceIndex | reliabilityScore (1–5) | deliveryRadius (km)
```

**Sample Traders:** Aavin Milk Cooperative, Vellore District Farmers Market (Sathuvachari), Sri Murugan Wholesale Grains (Katpadi), Arcot Road Vegetable Hub, Nilgiris Tea Wholesale Depot, SRM Agri Supplies (Ranipet Road)

**Map:** React-Leaflet + CartoDB Dark Matter; custom SVG markers per trader type; VIT campus as glowing pulse marker; animated dash-array polylines from VIT to each trader

**Filter Bar:** By ingredient supplied | Trader type | Price range | Reliability

**List Panel:** Glass trader cards with distance (Haversine formula), reliability stars, FSSAI/certification badges, "View on Map" pan button

---

### Feature 4 — Non-Local Sourcing + Transport Efficiency

**Component:** `src/components/supply-chain/SupplyChain.jsx`

**Purpose:** Show non-local ingredient suppliers and quantify carbon/cost savings from consolidated shipments.

**Non-Local Items:** Chickpeas (Rajasthan/MP), Wheat flour (Punjab/Haryana), Urad Dal (MP), Kidney Beans (Himachal), Soya Chunks (MP), Sugar (UP/Maharashtra), Maida (AP), Besan (Rajasthan), Coffee powder (Coorg), Coconut oil (Kerala)

**Nearby Wholesale Cities:** Chennai (90km), Salem (80km), Bangalore (220km), Coimbatore (210km)

**Transport Clubbing Algorithm:**
1. Group by origin region (North / South / Central India)
2. Group by shelf life (>30 days vs <30 days)
3. Consolidate same-region long-shelf-life items into monthly orders
4. Calculate: individual vs clubbed CO₂ (EPA factor: 0.27 kg CO₂/ton-km) and INR savings

**Charts:** Stacked bar (Recharts): individual vs clubbed orders; Funnel chart: Items → Orders → Shipments → Carbon; animated SVG truck on route simulation

**Extended Map:** Same Leaflet instance, zoomed to South India; Leaflet.markercluster for origin bundling; animated route truck icons

---

### Feature 5 — Local Ingredient Substitution Engine

**Component:** `src/components/substitution/SubstitutionEngine.jsx`

**Purpose:** Suggest nutritionally similar, cost-effective, locally available alternatives for non-local ingredients.

**Substitution Pairs:**
- Chickpeas → Green Gram (Moong) / Black-eyed Peas
- Kidney Beans → Cowpeas (Lobia)
- Soya Chunks → Groundnut (peanut-based protein)
- Wheat Flour → Ragi Flour (Krishnagiri)
- Maida → Jowar/Sorghum flour
- Besan → Local AP-border chickpea variety
- Sugar → Palm Jaggery (Villupuram/Cuddalore)

**Substitution Card Layout:**
- Left (red-tint glass): Original item
- Center: Metrics arrow (nutritional match %, cost diff %, CO₂ saving)
- Right (green-tint glass): Local alternative
- Nutritional match: react-circular-progressbar radial ring
- Cost delta badge: green ▼ (cheaper) / amber ▲ (pricier)
- "Apply to Menu Simulation" button: visual-only monthly summary with updated frequency chart

**Filters:** By category (protein/grains/sweeteners) | Cost impact | Already in menu

---

### Feature 6 — Ingredient Origin Heatmap (Animated World Map)

**Component:** `src/components/origin-heatmap/OriginHeatmap.jsx`

**Purpose:** Visualize where every mess ingredient originates geographically, with animated supply chain pathways to Vellore.

**Libraries:** D3.js v7 (geoNaturalEarth1 projection), react-simple-maps, Framer Motion

**Map Design:**
- Ocean: `#0A0E1A`; Land: `#141B2D`; Borders: `#1E2940`; India highlight: `#1A2440`
- VIT Vellore: glowing 3-ring mint pulse marker
- Origin dots: Green (local ≤150km), Amber (India >150km), Red (>500km)
- Path thickness ∝ monthly ingredient frequency
- Animated great-circle paths: D3 geoInterpolate, stroke-dasharray + requestAnimationFrame, pulsing opacity (0.3→1.0→0.3 loop)
- Hover tooltip: ingredient name, region, monthly frequency, local/non-local badge

**Origin Data Sample:**

| Ingredient | Region | Locally Sourced |
|---|---|---|
| Rice | Cauvery Delta, TN | Yes |
| Milk | Vellore District | Yes |
| Tamarind | Vellore/Krishnagiri | Yes |
| Wheat Flour | Punjab | No |
| Chickpeas | Madhya Pradesh | No |
| Coconut | Kerala | No |

**Filters:** Show all / Local only / Non-local only; By category; Min frequency slider

---

### Feature 7 — Sustainable & Green Sourcing Recommendations

**Component:** `src/components/green-sourcing/GreenSourcing.jsx`

**Purpose:** Curated, actionable sustainability strategies for bulk procurement with cost efficiency context.

**Content Sections:**
1. **Seasonal Sourcing Calendar:** Monthly CSS grid showing peak-season TN ingredients (mint = in-season, amber = off-season with import warning)
2. **Certified Supplier Network:** Table of FSSAI/organic-certified suppliers with CO₂ rating, cost tier, filter by certification
3. **Bulk Ordering Calendar Optimizer:** Horizontal scrollable timeline of optimal bulk-purchase months for shelf-stable items with INR savings estimates
4. **Green Packaging & Zero-Waste Section:** Biodegradable/bulk/reusable recommendations linked to local vendors
5. **Carbon Scorecard:** Chart.js doughnut gauge showing monthly supply chain CO₂ (current vs optimized); what-if simulator toggling each recommendation with live gauge update
6. **Government Schemes Panel:** TNEGA, Aavin cooperative, PM-KISAN, APEDA info cards with external links

---

### Feature 8 — Live Stats: Student Count & Motivational Ticker

**Component:** `src/components/live-stats/LiveStats.jsx`

**Purpose:** Energetic, heavily animated display of mess scale, nutritional metrics, and inspirational content.

**Student Counter:**
- Display font: "Orbitron" or "Share Tech Mono"
- Count-up from 0 → 20,514 (react-countup, 2.5s, easeOut) on page entry
- tsParticles orbit effect around the counter
- SVG ECG heartbeat pulse line beneath counter
- Periodic flicker simulation every 8–12s (digit scramble → re-settle CSS keyframes)

**Metric Strip (3 cards):**
- 🍽 Meals Served Today: ~61,542 (3 × 20,514)
- 🥗 Unique Dishes This Month: computed from menuData
- 🌱 Local Ingredients This Month: % of locally sourced items

**Nutritional Quote Ticker:**
- 20+ rotating quotes (cross-fade every 6s)
- Framer Motion entry: `x: 100→0, opacity: 0→1`; exit: `x: -100, opacity: 0`

**Nutritional Fact Cards:** 3-column grid of "Did You Know?" glass cards with Lottie icons, ingredient facts, and monthly frequency counts; auto-rotate every 5s with card-flip CSS animation

**Daily Wellness Indicator:** 5-segment horizontal strip (Protein | Carbs | Fat | Fiber | Vitamins) with proportional animated Framer Motion fill bars based on the day's ingredients

---

### Bonus Features

| Feature | Description |
|---|---|
| Menu Similarity Finder | Jaccard similarity score against all dataset dates; shows top 3 most similar days |
| Mess Diversity Score | Weekly/monthly (unique dishes / total servings) × 100; trend line chart; color-coded thresholds |
| Ingredient Waste Risk Estimator | Flags ingredients used < 5×/month as "Low Utilization" with "Reduce Order" badge |
| Quick Print / Weekly PDF | react-to-print generates clean white-background 7-day menu PDF |
| Mess Feedback Mood Indicator | Emoji slider (😞→🤩); localStorage aggregate; session-only donut chart |

---

## 8. Data Architecture

### Source Files

**File 1 — Full_Meal_Core_Ingredients.xlsx**
- Sheet: "Meal Database" | 336 rows
- Columns: Meal Type | Dish Name | Core Ingredients (comma-separated)
- Special handling: "core ingredients vary" → empty array + amber ⚠ UI badge

**File 2 — combined_cleaned_file.xlsx**
- Sheet 1 "Cleaned_Data": 812 rows | Date (DD.MM.YYYY) | Day | Meal Type | dish_1…dish_12
- Coverage: 01.07.2025 – 31.10.2025
- Sheet 2 "Meal_Type_Analysis": 344 rows | Dish frequency by meal type

### Processing Pipeline (menuData.js)
1. Parse DD.MM.YYYY → ISO YYYY-MM-DD keys
2. Group by date + meal type into nested object
3. Join each dish to core ingredients from File 1
4. Frequency count per date range via Counter Map
5. Pre-compute monthly rollups per YYYY-MM key

### Top Ingredients (August 2025)
Milk (298) · Tamarind (269) · Rice (217) · Toor Dal (141) · Tomato (128) · Lentils (127) · Wheat Flour (71) · Coffee Powder (62) · Tea Leaves (60)

### Top Dishes (All-Time)
Sambar (396) · White Rice (394) · Rasam (392) · Phulka (220) · Coffee (219) · Milk (219) · Tea (213) · Chutney (160) · Curd (117)

---

## 9. Shared Components

| Component | Purpose |
|---|---|
| `GlassCard.jsx` | Base glassmorphism card wrapper |
| `MealColumn.jsx` | Renders one meal type's dishes as animated chips |
| `TraderCard.jsx` | Reusable trader info card |
| `AnimatedNumber.jsx` | Count-up animation wrapper |
| `FilterBar.jsx` | Reusable filter/tag UI (Features 3, 4, 5) |

---

## 10. Performance Requirements

| Requirement | Target |
|---|---|
| Initial bundle | ≤ 350KB gzipped |
| Full site | ≤ 1.5MB gzipped |
| Code splitting | React.lazy + Suspense per feature |
| Map loading | Dynamic import only when Features 3 or 4 are active |
| D3 world map | React.memo to prevent re-renders (Feature 6) |
| Particles | Max 40 particles; pauses on hidden tab (Page Visibility API) |
| Reduced motion | All animations respect `prefers-reduced-motion` |
| Image assets | Zero raster images — all visual elements are SVG/CSS/Lottie |

---

## 11. Accessibility Requirements

- All interactive elements have `aria-label` attributes
- Color contrast ≥ 4.5:1 (text on dark backgrounds)
- Full keyboard navigation with visible `focus-visible` ring styles
- Tab-index management for all features
- Live regions (`aria-live`) for dynamic content in Feature 8
- All charts include a visually-hidden `<table>` data alternative
- Screen reader announcements for student counter and ticker

---

## 12. Responsive Design

| Breakpoint | Layout Behavior |
|---|---|
| Mobile (< 640px) | Bottom tab bar; single-column charts; full-width cards |
| Tablet (768–1023px) | Icon-only sidebar; 2-column layouts |
| Desktop (≥ 1024px) | Full sidebar; split-panel layouts; multi-column charts |

---

## 13. Data Accuracy Limitations

1. Dishes with "core ingredients vary" return empty ingredient arrays — flagged with amber ⚠ badge throughout
2. Trader database is representative, not live-scraped — must be verified by VIT procurement before deployment
3. Carbon calculations use EPA truck emission factor (0.27 kg CO₂/ton-km) — approximate values
4. Nutritional scoring uses simplified macro-category assignments — not full ICMR NIN database
5. Menu data covers July–October 2025 only; Feature 1 defaults to closest available date
6. Student counter (20,514) is a static simulated display, not a live enrollment feed

---

## 14. Future Roadmap

| Version | Key Additions |
|---|---|
| v2.0 | Admin panel (CRUD with Supabase), Excel upload, role-based access |
| v2.1 | Student dietary profiles, allergen flagging, personalized nutrition |
| v2.2 | Live IoT queue counter, WhatsApp bot, PWA push notifications |
| v2.3 | Live commodity price APIs (e-NAM, AGMARKNET), auto-PO generation, supplier ratings |
| v3.0 | Claude API (claude-sonnet-4-20250514) for menu suggestions, NL queries, nutritional gap analysis |

---

## 15. Folder Structure

```
/src
  /components
    /dashboard        Feature 1: Today's menu dashboard
    /date-menu        Feature 2: Date picker + ingredient breakdown
    /local-traders    Feature 3: Local wholesale traders map
    /supply-chain     Feature 4: Non-local sourcing + transport clubbing
    /substitution     Feature 5: Local ingredient substitution engine
    /origin-heatmap   Feature 6: Animated ingredient origin world map
    /green-sourcing   Feature 7: Sustainable sourcing recommendations
    /live-stats       Feature 8: Student count + motivational ticker
  /data
    menuData.js       All daily menus (July–October 2025)
    ingredients.js    Dish → core ingredients lookup map
    traders.js        Local and regional wholesale trader database
    origins.js        Ingredient → geographic origin coordinates
    nutrition.js      Nutrition info per ingredient
    substitutions.js  Substitution pairs database
  /hooks
    useIngredients.js
    useMonthlyFrequency.js
    useDateMenu.js
  /animations
    lottie/           Lottie JSON files (leaf, flame, cart, globe, etc.)
  App.jsx
  main.jsx
  index.css
```

---

*PRD Version 1.0 — VIT Vellore Mess Management Portal*
*Prepared April 2026*
