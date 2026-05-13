# VIT Vellore Mess Management & Sustainability Portal

A data-driven, fully static front-end web application serving the 20,514 students, mess administrators, procurement officers, and sustainability coordinators at Vellore Institute of Technology (VIT).

## 🌟 Overview

The portal transforms raw mess menu data and ingredient databases into a visually rich, interactive platform without requiring any backend server. It provides tools for daily menu browsing, ingredient analytics, local sourcing maps, supply chain optimization, and carbon sustainability reporting.

## ✨ Key Features

- **Daily Menu Dashboard**: View the complete menu for today with a time-based animated greeting.
- **Ingredient Analysis**: Full ingredient breakdown for any selected date, with daily and monthly frequency charts.
- **Local Trader Directory**: Map and directory of local wholesale traders for high-frequency, locally sourceable ingredients.
- **Supply Chain Optimization**: Visualizes non-local ingredient suppliers and quantifies carbon/cost savings from consolidated shipments.
- **Substitution Engine**: Suggests nutritionally similar, cost-effective, locally available alternatives for non-local ingredients.
- **Origin Heatmap**: Animated geographic world map visualizing where mess ingredients originate.
- **Green Sourcing Recommendations**: Actionable sustainability strategies for bulk procurement.
- **Live Stats**: Energetic display of mess scale, nutritional metrics, and inspirational content.

## 🛠 Tech Stack

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS 3 (custom config) with Glassmorphism
- **State Management**: Zustand
- **Animations**: Framer Motion 11, GSAP 3, React Spring, Lottie
- **Data Visualization**: Recharts 2, Chart.js 4, D3.js v7
- **Mapping**: React-Leaflet 4 + Leaflet 1.9 (CartoDB Dark Matter)

## 🚀 Getting Started

To run the application locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/rishithraswant-eng/mess-management.git
   cd mess-management/vit-mess-portal
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173/` to view the application.

## 🎨 Design System

The application uses a modern, dark-themed design system with a focus on vibrant accents and glassmorphism.
- **Base Background**: `#0A0E1A`
- **Accents**: Mint (`#00E5A0`), Amber (`#F5A623`), Violet (`#7C3AED`)
- **Typography**: Syne (Display), DM Sans (Body), JetBrains Mono (Data)

## 📄 Documentation

For full product details, refer to the [Product Requirements Document (PRD)](VIT_Mess_PRD.md) included in the repository.
