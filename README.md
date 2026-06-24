# Pharmacy_BillingSystem

MediLedger is a state-of-the-art landing page and solution showcase built for modern retail pharmacies and wholesale pharmaceutical distributors. The application features a rich, responsive interface designed to present product capabilities, demonstrate key operational metrics, and capture customer consultation leads.

MediLedger is a state-of-the-art landing page and solution showcase built for modern retail pharmacies and wholesale pharmaceutical distributors. The application features a rich, responsive interface designed to present product capabilities, demonstrate key operational metrics, and capture customer consultation leads.

---

## 🚀 Key Features

- **Rich Premium Aesthetics**: High-end styling utilizing standard CSS variables, modern card layouts, custom glowing boundaries, and blur-based background mesh decorators.
- **Adaptive Dark / Light Modes**: A smooth theme toggle that transitions colors, backgrounds, icons, and focus highlights instantly. Choices are persisted automatically in local storage (`localStorage`).
- **Interactive Dashboard Preview**: Simulated live pharmacy overview widget featuring animated stock accuracy ratios, live revenue statistics, and alerts.
- **Dynamic Segmented Showcase**: Tabs allowing visitors to switch between Retail Pharmacy and Wholesale Distribution feature lists seamlessly.
- **Lead Generation Consultation Form**: Input form featuring real-time client-side validations, customized red error glow cues, and a clean successful submission confirmation banner.
- **Fully Responsive Architecture**: Adaptable design layouts optimized for large monitors, laptops, tablets, and mobile devices.

---

## 🛠️ Technology Stack

- **Framework**: [React (v18+)](https://react.dev/)
- **Bundler & Build Tool**: [Vite (v5+)](https://vitejs.dev/)
- **Language**: JavaScript (ES6+), JSX
- **Styling**: Vanilla CSS (CSS Variables / Custom Properties, Backdrop Filters, Keyframe Animations)
- **Icons**: Inline SVG Vector paths

---

## 📁 Directory Structure

```text
├── index.html          # Entry HTML template (Google Fonts & theme pre-loading)
├── package.json        # Node script definitions and project dependencies
├── vite.config.js      # Vite build configurations
├── tsconfig.json       # Optional TypeScript/JS helper configurations
├── dist/               # Production compiled distribution directory (after build)
└── src/
    ├── main.jsx        # App mounting entry point
    ├── App.jsx         # Main React component containing data model, logic, and views
    └── index.css       # Core design system stylesheet (variables, layouts, component CSS)
```

---

## 🚦 Getting Started

Follow the instructions below to set up and run the project locally.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### Installation

1. Open a terminal in the root project directory:
   ```bash
   npm install
   ```

### Running the Development Server

1. Start the Vite dev environment:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3002](http://localhost:3002) (or the port shown in your terminal) in your browser.

### Building for Production

1. Compile and minify the assets for hosting:
   ```bash
   npm run build
   ```
2. The output bundles will be generated under the `dist/` directory.

---

## 🎨 Design System & Customization

The aesthetics are controlled via CSS Custom Properties located inside `src/index.css`. You can customize fonts, colors, or shadows by modifying variables under `:root` and `[data-theme="dark"]`.

### Core Colors & Effects

- **Teal / Cyan Accents**: Active actions, hover indicators, gradients (`#0f766e` to `#10b981`).
- **Glassmorphism**: Panels use `backdrop-filter: blur(16px)` along with thin translucent borders (`rgba(255, 255, 255, 0.05)`) to layer content beautifully over colored mesh gradients.
- **Micro-animations**: Transition duration defaults are set to `0.3s ease` to keep interactive changes (buttons, inputs, links, card raises) feeling quick, snappy, and responsive.
>>>>>>> a5c1db1 (Add README)
