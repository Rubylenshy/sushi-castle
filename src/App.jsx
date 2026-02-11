import React from 'react';
import {
  Navigation,
  Hero,
  Menu,
  CartDrawer,
  Experience,
  Reservations,
  Footer
} from './components';

function App() {
  return (
    <div className="bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-200 font-sans selection:bg-gold-600 dark:selection:bg-gold-900 selection:text-white dark:selection:text-white overflow-x-hidden scroll-smooth">
      {/* Noise Overlay */}
      <div className="noise-bg"></div>

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Menu Section */}
      <Menu />

      {/* Experience Section */}
      <Experience />

      {/* Reservations Section */}
      <Reservations />

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  );
}

export default App;
