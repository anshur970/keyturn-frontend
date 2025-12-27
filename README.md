# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


KeyTurn/
├─ package.json
├─ vite.config.js
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ index.css
   ├─ layouts/
   │  └─ AppShell.jsx
   ├─ pages/
   │  ├─ Dashboard.jsx
   │  ├─ Fleet.jsx
   │  ├─ Reservations.jsx
   │  ├─ Customers.jsx
   │  ├─ Agents.jsx
   │  ├─ RatePlans.jsx
   │  ├─ DamageReports.jsx
   │  ├─ Invoices.jsx
   │  ├─ Analytics.jsx
   │  └─ Settings.jsx
   ├─ ui/
   │  ├─ TopHeader.jsx
   │  ├─ Sidebar.jsx
   │  ├─ FleetFilters.jsx
   │  ├─ VehicleCard.jsx
   │  ├─ StatusBadge.jsx
   │  ├─ AddVehicleModal.jsx
   │  ├─ PageScaffold.jsx
   │  ├─ TableShell.jsx
   │  ├─ SearchBar.jsx
   │  └─ Pill.jsx
   └─ redux/
      ├─ store.js
      └─ slices/
         ├─ fleetSlice.js
         ├─ reservationsSlice.js
         ├─ ratePlansSlice.js
         ├─ damageReportsSlice.js
         ├─ customersSlice.js
         ├─ agentsSlice.js
         └─ invoicesSlice.js
# keyTurn-Rental
