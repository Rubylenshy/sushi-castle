import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';

export const MenuCard = ({ item }) => {
  const { addToCart, formatPrice } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(item);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <div className="group relative bg-stone-100/50 dark:bg-stone-900/40 border border-stone-300 dark:border-stone-800/50 hover:border-stone-400 dark:hover:border-stone-700 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/50 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-stone-200 dark:bg-stone-800">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent group-hover:via-stone-950/20"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-gold-500 dark:text-gold-500 text-xs font-bold uppercase tracking-wider mb-1">
              {item.category}
            </p>
            <h3 className="text-lg font-serif text-stone-950 dark:text-white">
              {item.name}
            </h3>
          </div>
          <p className="text-xl font-bold text-gold-500 dark:text-gold-500">
            {formatPrice(item.price)}
          </p>
        </div>

        <p className="text-stone-600 dark:text-stone-400 text-sm mb-6 leading-relaxed h-10">
          {item.description}
        </p>

        <button
          onClick={handleAddToCart}
          id={`btn-add-${item.id}`}
          className={`w-full py-3 px-4 rounded text-xs font-bold uppercase tracking-wider border transition-all duration-300 flex items-center justify-center gap-2 ${
            isAdded
              ? 'bg-stone-950 dark:bg-stone-100 text-white dark:text-stone-950'
              : 'border-stone-400 dark:border-stone-700 text-stone-700 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white hover:bg-stone-200 dark:hover:bg-stone-800'
          }`}
        >
          {isAdded ? (
            <>
              <Icon icon="solar:check-circle-linear" className="text-lg" />
              Added!
            </>
          ) : (
            <>
              <Icon icon="solar:cart-plus-linear" className="text-lg" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
};
