import React from 'react';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';

export const CartItem = ({ item }) => {
  const { updateQty, formatPrice } = useCart();

  return (
    <div className="bg-stone-900/50 dark:bg-stone-900/50 border border-stone-800 dark:border-stone-800 rounded-lg p-3 flex gap-3 hover:border-stone-700 dark:hover:border-stone-700 transition-colors">
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 object-cover rounded"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-serif text-white dark:text-white">{item.name}</h4>
        <p className="text-xs text-stone-400 dark:text-stone-400 mb-2">{formatPrice(item.price)}</p>
        <div className="flex items-center gap-1 bg-stone-800 dark:bg-stone-800 rounded w-fit">
          <button
            onClick={() => updateQty(item.id, -1)}
            className="w-5 h-5 flex items-center justify-center text-stone-400 dark:text-stone-400 hover:text-white dark:hover:text-white text-xs"
          >
            -
          </button>
          <span className="px-2 text-xs text-white dark:text-white">{item.qty}</span>
          <button
            onClick={() => updateQty(item.id, 1)}
            className="w-5 h-5 flex items-center justify-center text-stone-400 dark:text-stone-400 hover:text-white dark:hover:text-white text-xs"
          >
            +
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-gold-500 dark:text-gold-500 text-sm">
          {formatPrice(item.price * item.qty)}
        </p>
      </div>
    </div>
  );
};
