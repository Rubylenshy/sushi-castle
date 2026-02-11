import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';
import { CartItem } from './CartItem';

export const CartDrawer = () => {
  const { cart, isCartOpen, toggleCart, getCartTotal, formatPrice, clearCart } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckout(true);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setTimeout(() => {
        clearCart();
        setIsCheckout(false);
        setIsSubmitted(false);
        toggleCart();
      }, 2000);
    }, 1500);
  };

  const goBackToCart = () => {
    setIsCheckout(false);
    setIsSubmitted(false);
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          onClick={toggleCart}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 opacity-100 transition-opacity duration-300"
        ></div>
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-stone-925 z-50 transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-l border-white/5 flex flex-col shadow-2xl shadow-black ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-800 dark:border-stone-800 flex justify-between items-center bg-stone-950 dark:bg-stone-950">
          <h2 className="font-serif text-2xl text-white dark:text-white">Your Selection</h2>
          <button
            onClick={toggleCart}
            className="text-stone-500 dark:text-stone-500 hover:text-white dark:hover:text-white transition-colors"
          >
            <Icon icon="solar:close-circle-linear" className="text-2xl" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col min-h-0">
          {!isCheckout ? (
            <>
              {/* Items Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-stone-500 dark:text-stone-500">
                    <Icon icon="solar:cart-large-linear" className="text-5xl mb-4 opacity-30" />
                    <p className="text-sm">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <CartItem key={item.id} item={item} />
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-stone-800 dark:border-stone-800 bg-stone-950 dark:bg-stone-950">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-stone-400 dark:text-stone-400 text-sm">Total</span>
                    <span id="cart-total" className="text-2xl font-bold text-white dark:text-white">
                      {formatPrice(getCartTotal())}
                    </span>
                  </div>
                  <p className="text-[10px] text-stone-600 dark:text-stone-600 mb-6">
                    Tax and shipping calculated at checkout
                  </p>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-white dark:bg-white text-stone-950 dark:text-stone-950 font-bold uppercase tracking-widest text-xs rounded hover:bg-stone-200 dark:hover:bg-stone-200 transition-colors flex justify-center items-center gap-2"
                  >
                    <Icon icon="solar:bag-linear" className="text-lg" />
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </>
          ) : isSubmitted ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 animate-fade-in">
              <Icon icon="solar:check-circle-bold" className="text-6xl text-emerald-500 dark:text-emerald-500 mb-4" />
              <h3 className="text-xl font-serif text-white dark:text-white mb-2">Order Confirmed!</h3>
              <p className="text-stone-400 dark:text-stone-400 text-sm">
                Thank you for your order. Your sushi will be prepared with care.
              </p>
            </div>
          ) : (
            <>
              {/* Back Button */}
              <div className="p-6 border-b border-stone-800 dark:border-stone-800 flex items-center gap-2">
                <button
                  onClick={goBackToCart}
                  className="hover:text-white dark:hover:text-white text-stone-500 dark:text-stone-500 flex items-center text-xs uppercase tracking-wider font-bold transition-colors"
                >
                  <Icon icon="solar:arrow-left-linear" className="mr-2" />
                  Back to Cart
                </button>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleSubmitOrder} className="flex-1 flex flex-col p-6 overflow-y-auto">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <Icon icon="solar:spinner-linear" className="text-4xl text-white dark:text-white animate-spin" />
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg text-white dark:text-white font-serif mb-6">Delivery Details</h3>

                    <div className="space-y-4 mb-8">
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        required
                        className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                      />
                      <textarea
                        placeholder="Delivery Address"
                        required
                        rows="3"
                        className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                      ></textarea>
                    </div>

                    <h3 className="text-lg text-white dark:text-white font-serif mb-4">Payment</h3>
                    <div className="bg-stone-900 dark:bg-stone-900 rounded border border-stone-800 dark:border-stone-800 p-4 mb-8">
                      <p className="text-stone-400 dark:text-stone-400 text-sm mb-4">Card Details</p>
                      <input
                        type="text"
                        placeholder="Card Number"
                        required
                        className="w-full bg-stone-800 dark:bg-stone-800 border border-stone-700 dark:border-stone-700 rounded px-3 py-2 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500 mb-3"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          required
                          className="bg-stone-800 dark:bg-stone-800 border border-stone-700 dark:border-stone-700 rounded px-3 py-2 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          required
                          className="bg-stone-800 dark:bg-stone-800 border border-stone-700 dark:border-stone-700 rounded px-3 py-2 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                        />
                      </div>
                    </div>

                    <div className="mt-auto">
                      <div className="flex justify-between mb-4 pb-4 border-t border-stone-800 dark:border-stone-800 pt-4">
                        <span className="text-stone-400 dark:text-stone-400">Total</span>
                        <span id="checkout-total" className="font-bold text-lg text-gold-500 dark:text-gold-500">
                          {formatPrice(getCartTotal())}
                        </span>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-4 bg-white dark:bg-white text-stone-950 dark:text-stone-950 font-bold uppercase tracking-widest text-xs rounded hover:bg-stone-200 dark:hover:bg-stone-200 transition-colors"
                      >
                        Complete Payment
                      </button>
                    </div>
                  </>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
};
