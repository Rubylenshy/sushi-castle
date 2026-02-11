import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { menuItems, categories } from '../data/menu';
import { MenuCard } from './MenuCard';

export const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-gold-500 dark:text-gold-500 text-xs font-bold uppercase tracking-widest mb-2 block">
              Culinary Selections
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-950 dark:text-white mb-4">
              Our Menu
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-md text-sm leading-relaxed">
              Handpicked ingredients. Timeless techniques. Pure perfection in every bite.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-category={category}
                className={`filter-btn px-4 py-2 rounded text-xs font-bold uppercase tracking-wider whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-stone-950 dark:bg-stone-100 text-white dark:text-stone-950'
                    : 'border border-stone-300 dark:border-stone-800 text-stone-700 dark:text-stone-400 hover:border-stone-600 dark:hover:border-stone-600 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white transition-colors text-sm uppercase tracking-widest border-b border-transparent hover:border-stone-950 dark:hover:border-white pb-1">
            View Full Menu (PDF)
            <Icon icon="solar:download-minimalistic-linear" />
          </a>
        </div>
      </div>
    </section>
  );
};
