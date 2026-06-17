# Refactor JNPT Maritime Digital Twin — Module-Based Navigation Architecture

Transform the monolithic all-in-one dashboard into an enterprise command-center with dedicated page modules, clean navigation, and a full-screen live map home screen.

## Current Architecture

The app currently renders **everything simultaneously** in `App.tsx`:
- `Header` (top bar with time/weather/status)
- `LeftSidebar` (Fleet Monitor + Infrastructure tabs, 320px wide)
- Center map (`PortMap` / `VesselInspector3D`)
- `RightSidebar` (Alerts + VTS Feed, 320px wide)
- `BottomPanel` (Analytics charts + AI Insights + Simulation Controls)

The root layout uses `h-full overflow-hidden`, which clips the bottom panel and prevents scrolling.

---

## Proposed Changes

### 1. Fix Layout — Scrolling & Overflow (ISSUE 1)

#### [MODIFY] [index.css](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/index.css)

Change root `html, body, #root` from `height: 100%; overflow: hidden` to `min-height: 100vh; overflow-y: auto` so the page can scroll when content exceeds viewport.

---

### 2. Add `activePage` State to Zustand Store

#### [MODIFY] [useStore.ts](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/store/useStore.ts)

Add to the store:
```ts
type Page = 'home' | 'fleet' | 'infrastructure' | 'alerts' | 'vts' | 'analytics' | 'ai';

// In the store interface:
activePage: Page;
setActivePage: (page: Page) => void;

// Default:
activePage: 'home',
setActivePage: (activePage) => set({ activePage }),
```

---

### 3. Create Command Menu (Slide-Out Navigation)

#### [NEW] [CommandMenu.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/layout/CommandMenu.tsx)

- Hamburger icon button in the header's right side
- On click: opens a slide-out panel from the right edge
- Lists 7 navigation entries with icons:
  - Dashboard Home
  - Fleet Monitor
  - Infrastructure
  - Alerts & Anomaly Center
  - VTS Operations Feed
  - Analytics
  - AI Cognitive Insights
- Clicking a menu item: calls `setActivePage(...)` and closes the menu
- Active page highlighted with cyan glow
- Glassmorphism styling consistent with the existing design system
- Click outside or press Escape to close

---

### 4. Update Header with Navigation Menu Button

#### [MODIFY] [Header.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/layout/Header.tsx)

- Import and render the `CommandMenu` component in the right section of the header
- Add a hamburger/command menu button icon next to the existing bell icon
- The menu button should be visually prominent (glowing border)

---

### 5. Create Dedicated Page Components

#### [NEW] [FleetPage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/FleetPage.tsx)

Full-width page containing:
- Fleet KPIs (from LeftSidebar fleet tab)
- Vessel search and filtering
- Fleet vessel cards in a responsive grid layout
- All existing vessel interaction logic preserved

#### [NEW] [InfrastructurePage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/InfrastructurePage.tsx)

Full-width page containing:
- Terminal cards (BMCT, GTI, NSICT, etc.) from LeftSidebar infra tab
- Berth/crane utilization metrics
- Responsive grid layout

#### [NEW] [AlertsPage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/AlertsPage.tsx)

Full-width page containing:
- Alert severity filters (All, Critical, High, Medium, Low)
- Alert cards in a table/card layout
- All existing alert logic (acknowledge, vessel link, etc.)

#### [NEW] [VTSPage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/VTSPage.tsx)

Full-width page containing:
- VTS Operations Feed events (from RightSidebar)
- Search logs, export logs, filter by vessel
- Card-based event display

#### [NEW] [AnalyticsPage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/AnalyticsPage.tsx)

Full-width page containing:
- Tabbed layout: Operations, Efficiency, Logistics
- All existing chart data and Recharts components from BottomPanel
- SCADA overview widgets
- Responsive grid, no cropping
- Simulation controls bar

#### [NEW] [AIInsightsPage.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/components/pages/AIInsightsPage.tsx)

Full-width page containing:
- All AI insights as large cards
- Each card shows: Title, Confidence Score, Affected Vessel, Recommendation, Deploy Action Button
- High Priority / Warning / Info grouping

---

### 6. Refactor App.tsx — Conditional Page Rendering

#### [MODIFY] [App.tsx](file:///c:/Users/Aarya%20Dixit/Desktop/digital_twin_website%20-%20part2/src/App.tsx)

Replace the current monolithic layout with:

```tsx
const App: React.FC = () => {
  useSimulationEngine();
  const { activePage } = useStore();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;  // Map + MapControls + VesselDrawer only
      case 'fleet':
        return <FleetPage />;
      case 'infrastructure':
        return <InfrastructurePage />;
      case 'alerts':
        return <AlertsPage />;
      case 'vts':
        return <VTSPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'ai':
        return <AIInsightsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen ...">
      <Header />
      <main className="flex-1 ...">
        {renderPage()}
      </main>
    </div>
  );
};
```

The **Home page** shows ONLY:
- Full-screen JNPT Live Maritime Map
- 2D/3D view mode toggle
- Map controls (layers, reset, fullscreen)
- Vessel click interactions + VesselDrawer popup

No sidebars, no graphs, no fleet cards, no alerts.

---

### 7. Preserve Existing Components

The existing components **are not deleted** — they are reused inside the new page components:
- `PortMap`, `MapControls`, `VesselInspector3D`, `VesselDrawer` → used in HomePage
- `LeftSidebar` fleet logic → extracted into FleetPage
- `LeftSidebar` infra logic → extracted into InfrastructurePage
- `RightSidebar` alerts → extracted into AlertsPage
- `RightSidebar` VTS feed → extracted into VTSPage
- `BottomPanel` charts → extracted into AnalyticsPage
- `AIInsightsPanel` → used in AIInsightsPage

---

## Open Questions

> [!IMPORTANT]
> **Simulation Controls placement**: The SimulationControls (play/pause/speed/timeline) currently live in BottomPanel. Should they:
> - (A) Be moved to the Header (visible on all pages), or
> - (B) Only appear on the Home page and Analytics page?
> 
> I'll default to **(A) — placing them in the header** so timeline scrubbing is always accessible, but let me know if you prefer otherwise.

> [!NOTE]
> **LeftSidebar and RightSidebar files**: These files won't be deleted but will no longer be imported in App.tsx. Their rendering logic will be extracted/adapted into the new page components. The original files will be preserved as-is for reference.

---

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure TypeScript compilation succeeds with no errors
- Run `npm run dev` and visually verify each page renders correctly

### Browser Verification
- Navigate to each of the 7 pages via the command menu
- Verify the home page shows only the map (no sidebars, no charts)
- Verify analytics page charts are fully visible and scrollable (no cropping)
- Verify all vessel interactions work (click vessel → drawer opens, 3D inspector)
- Verify alert acknowledgment, VTS feed, and AI insights all function correctly
- Test responsive behavior at different viewport sizes
