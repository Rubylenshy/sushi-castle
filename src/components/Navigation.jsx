import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export const Navigation = () => {
  const { toggleCart, getCartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const cartCount = getCartCount();

  const handleMenuClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-40 transition-all duration-300">
      <div className="absolute inset-0 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-200 dark:border-white/5"></div>
      <div className="max-w-7xl mx-auto px-6 h-20 relative flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2 z-10">
          <div className="w-8 h-8 bg-stone-200 dark:bg-stone-200 rounded-sm flex items-center justify-center text-stone-950 rotate-45 group-hover:rotate-0 transition-transform duration-500">
            <Icon
              icon="solar:chef-hat-heart-linear"
              className="text-xl -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-stone-950 dark:text-white"
            />
          </div>
          <span className="font-display text-2xl tracking-widest-nav text-stone-950 dark:text-stone-100 font-bold ml-2">
            SUSHICASTLE
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-stone-600 dark:text-stone-400">
          <button
            onClick={() => handleMenuClick('menu')}
              className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            Menu
          </button>
          <button
            onClick={() => handleMenuClick('experience')}
            className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            Omakase
          </button>
          <button
            onClick={() => handleMenuClick('reservations')}
            className="hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            Reservations
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 z-10">
          <button
            onClick={toggleTheme}
            className="p-2 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white transition-colors"
            title="Toggle dark mode"
          >
            <Icon
              icon={isDark ? 'solar:sun-linear' : 'solar:moon-linear'}
              className="text-xl"
            />
          </button>

          <button
            onClick={toggleCart}
            className="relative p-2 text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white transition-colors group"
          >
            <Icon icon="solar:cart-large-linear" className="text-xl" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0 w-4 h-4 bg-white dark:bg-white text-stone-950 text-[10px] font-bold flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          <button className="hidden md:flex items-center gap-2 bg-stone-950 dark:bg-stone-100 text-white dark:text-stone-950 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider hover:bg-stone-800 dark:hover:bg-white hover:scale-105 transition-all duration-300">
            <span>Book Table</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
