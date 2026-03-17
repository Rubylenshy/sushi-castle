import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  Navigation,
  Hero,
  Menu,
  CartDrawer,
  Experience,
  Reservations,
  Footer,
} from './components';

// Lazy-load the full menu page so a missing file never crashes the home page
const MenuPage = lazy(() => import('./pages/MenuPage'));

// Shared shell — Navigation + CartDrawer always present on every route
const Shell = ({ children }) => (
  <div className="bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-200 font-sans overflow-x-hidden scroll-smooth">
    <div className="noise-bg" />
    <Navigation />
    {children}
    <CartDrawer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* ── Home ── */}
      <Route
        path="/"
        element={
          <Shell>
            <Hero />
            <Menu />
            <Experience />
            <Reservations />
            <Footer />
          </Shell>
        }
      />

      {/* ── Full Menu Page ── */}
      <Route
        path="/menu"
        element={
          <Shell>
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center text-stone-400 text-sm tracking-widest uppercase">
                  Loading menu…
                </div>
              }
            >
              <MenuPage />
            </Suspense>
          </Shell>
        }
      />
    </Routes>
  );
}

export default App;
