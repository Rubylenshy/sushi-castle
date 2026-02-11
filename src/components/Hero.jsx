import React from 'react';
import { Icon } from '@iconify/react';

export const Hero = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=2664&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-60 dark:opacity-50"
          alt="Sushi Preparation"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/20 to-stone-950 dark:from-stone-950/80 dark:via-stone-950/30 dark:to-stone-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-stone-950/80 dark:from-stone-950/90 dark:via-transparent dark:to-stone-950/90"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <div className="inline-flex items-center gap-2 border border-white/10 dark:border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full mb-8 animate-slide-up opacity-0" style={{ animationDelay: '0.2s' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-medium tracking-wide text-stone-300 dark:text-stone-300">
            New Omakase Menu Available
          </span>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-stone-400 dark:from-white dark:to-stone-400 mb-8 animate-slide-up opacity-0 tracking-tighter-loud" style={{ animationDelay: '0.4s' }}>
          Taste the
          <br />
          <span className="italic font-light text-stone-500 dark:text-stone-500">Silence</span>
        </h1>

        <p className="text-stone-400 dark:text-stone-400 text-lg md:text-xl max-w-lg mx-auto leading-relaxed mb-10 animate-slide-up opacity-0" style={{ animationDelay: '0.6s' }}>
          A culinary sanctuary where traditional craftsmanship meets modern refinement. Experience the purest form of sushi.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-slide-up opacity-0" style={{ animationDelay: '0.8s' }}>
          <button
            onClick={() => handleScroll('menu')}
            className="group relative w-full md:w-auto px-8 py-4 bg-stone-100 dark:bg-stone-100 text-stone-950 dark:text-stone-950 rounded overflow-hidden transition-all hover:scale-105"
          >
            <span className="relative z-10 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
              🍣 Browse Menu
            </span>
          </button>
          <button
            onClick={() => handleScroll('reservations')}
            className="w-full md:w-auto px-8 py-4 border border-stone-800 dark:border-stone-800 text-stone-300 dark:text-stone-300 rounded hover:border-stone-600 dark:hover:border-stone-600 hover:text-white dark:hover:text-white transition-colors text-sm font-bold uppercase tracking-widest bg-stone-950/50 dark:bg-stone-950/50 backdrop-blur-sm"
          >
            Make a Reservation
          </button>
        </div>
      </div>
    </header>
  );
};
