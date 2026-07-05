# Digital Twin Maritime System Website

A comprehensive web-based vessel monitoring and traffic management system with real-time telemetry, 3D visualization, and AI-powered insights for maritime operations.

## Description

The Digital Twin Maritime System is an advanced web application designed for maritime port operators and vessel management companies. It provides real-time monitoring of vessel positions, telemetry data, and operational status through an integrated 2D map view and interactive 3D vessel inspector. The system combines AI-driven insights with comprehensive fleet management capabilities to optimize maritime operations.

## Features

- **2D VTS Map View** - Interactive vessel traffic system map with real-time vessel tracking and positioning
- **3D Vessel Inspector** - Interactive 3D model visualization for detailed vessel inspection and analysis
- **Real-Time Telemetry** - Live monitoring of vessel parameters including speed, heading, engine temperature, fuel consumption, and more
- **Vessel Management** - Comprehensive fleet management with vessel information, status tracking, and operational details
- **Port Terminal Tracking** - Monitor terminal operations, vessel berths, and port activities
- **AI Insights Panel** - AI-powered analysis and recommendations for operational optimization
- **Simulation Engine** - Real-time simulation of vessel telemetry for testing and demonstration
- **KPI Dashboard** - Key performance indicators and metrics visualization
- **Health Monitoring** - Hull condition, engine condition, and overall vessel health status tracking
- **Responsive UI** - Modern, responsive interface optimized for desktop monitoring stations

## Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **3D Visualization:** Three.js
- **Mapping:** Leaflet with React-Leaflet
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Visualization:** Recharts
- **Icons:** Lucide React
- **Linting:** ESLint with TypeScript support

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Setup Steps

1. Clone the repository:
```bash
git clone https://github.com/Aarya-dixit/Digital_Twin_Maritime_System_Website_Final.git
cd Digital_Twin_Maritime_System_Website_Final
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Development

Start the development server with hot module replacement (HMR):
```bash
npm run dev
```

### Building for Production

Build the application for production:
```bash
npm run build
```

### Linting

Run ESLint to check code quality:
```bash
npm lint
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Folder Structure

```
Digital_Twin_Maritime_System_Website/
├── src/
│   ├── components/           # React components
│   │   ├── ai/              # AI Insights Panel components
│   │   ├── controls/        # Simulation and control components
│   │   ├── layout/          # Main layout components (Header, Sidebars, Panels)
│   │   ├── map/             # Map and 3D visualization components
│   │   └── panels/          # Data display panels and drawers
│   ├── data/                # Static data and configurations
│   ├── simulation/          # Simulation engine logic
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   ├── App.css              # Application styles
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── eslint.config.js        # ESLint configuration
└── README.md               # This file
```


## Contributors

This project was developed as a collaborative team effort:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/KanishkaGole">
        <img src="https://github.com/KanishkaGole.png" width="100px;" alt="Kanishka Gole"/>
        <br />
        <sub><b>Kanishka Gole</b></sub>
      </a>
      <br />
      <a href="https://github.com/Aarya-dixit/Digital_Twin_Maritime_System_Website_Final/commits?author=KanishkaGole" title="Code">💻</a>
    </td>
    <td align="center">
      <a href="https://github.com/Aarya-dixit">
        <img src="https://github.com/Aarya-dixit.png" width="100px;" alt="Aarya Dixit"/>
        <br />
        <sub><b>Aarya Dixit</b></sub>
      </a>
      <br />
      <a href="https://github.com/Aarya-dixit/Digital_Twin_Maritime_System_Website_Final/commits?author=Aarya-dixit" title="Code">💻</a>
    </td>
    <td align="center">
      <a href="">
        <img src="" width="100px;" alt="Arav Rakhasia"/>
        <br />
        <sub><b>Arav Rakhasia</b></sub>
      </a>
      <br />
      <a href="https://github.com/Aarya-dixit/Digital_Twin_Maritime_System_Website_Final/commits?author=Arav Rakhasia" title="Code">💻</a>
    </td>
  </tr>
</table>

---

## Contact

**Team Members:**

**Kanishka Gole**
- Email: kanishkag2020@gmail.com
- GitHub: [@KanishkaGole](https://github.com/KanishkaGole)

**Aarya Dixit**
- Email: gokuvegetaarya@gmail.com
- GitHub: [@Aarya-dixit](https://github.com/Aarya-dixit)

**Arav Rakhasia**
- Email: arav.rakhasia27@nmims.in
- GitHub: 

---

