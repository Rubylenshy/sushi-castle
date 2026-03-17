import React, { useState, useEffect } from 'react';
import { fullMenu } from '../data/menu';
import { useCart } from '../context/CartContext';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

const toId = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// ── Item row with thumbnail ───────────────────────────────────────────────────
const ItemRow = ({ item, sectionName }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    addToCart({
      id: `${toId(item.name)}-${item.price}`,
      name: item.name,
      price: item.price,
      category: sectionName,
      image: item.image || '',
      description: item.note || '',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-stone-100 dark:border-stone-800/60 last:border-0 group">

      {/* Thumbnail */}
      <div className="shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-stone-200 dark:bg-stone-800">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          // Fallback — subtle placeholder
          <div className="w-full h-full flex items-center justify-center text-stone-400 dark:text-stone-600 text-lg select-none">
            🍣
          </div>
        )}
      </div>

      {/* Name + note */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-stone-900 dark:text-stone-100 leading-snug truncate">
          {item.name}
        </p>
        {item.note && (
          <p className="text-[11px] text-stone-400 dark:text-stone-500 mt-0.5 leading-relaxed line-clamp-1">
            {item.note}
          </p>
        )}
      </div>

      {/* Price + cart button */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums whitespace-nowrap">
          {item.priceLabel ?? fmt(item.price)}
        </span>

        {!item.priceLabel && (
          <button
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className={`w-7 h-7 rounded-full text-sm font-bold flex items-center justify-center border transition-all duration-200 ${
              added
                ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-transparent scale-90'
                : 'border-stone-300 dark:border-stone-700 text-stone-400 dark:text-stone-500 opacity-0 group-hover:opacity-100 hover:border-stone-500 dark:hover:border-stone-400 hover:text-stone-800 dark:hover:text-white'
            }`}
          >
            {added ? '✓' : '+'}
          </button>
        )}
      </div>
    </div>
  );
};

// ── Subsection ────────────────────────────────────────────────────────────────
const Subsection = ({ sub, sectionName }) => (
  <div className="mb-8 last:mb-0">
    {sub.title && (
      <h4 className="text-[10px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-3 pb-2 border-b border-stone-100 dark:border-stone-800">
        {sub.title}
      </h4>
    )}
    {sub.items.map((item, i) => (
      <ItemRow key={i} item={item} sectionName={sectionName} />
    ))}
  </div>
);

// ── Section ───────────────────────────────────────────────────────────────────
const Section = ({ section }) => {
  const id = toId(section.section);
  return (
    <div id={id} className="scroll-mt-16 mb-16">
      <div className="flex items-center gap-4 mb-6">
        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        <h3 className="text-xl md:text-2xl font-serif text-stone-950 dark:text-white shrink-0 px-2">
          {section.section}
        </h3>
        <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
      </div>

      {section.description && (
        <p className="text-center text-xs text-stone-500 dark:text-stone-500 mb-6 max-w-xl mx-auto leading-relaxed">
          {section.description}
        </p>
      )}

      {section.subsections.map((sub, i) => (
        <Subsection key={i} sub={sub} sectionName={section.section} />
      ))}
    </div>
  );
};

// ── Sticky section nav ────────────────────────────────────────────────────────
const SectionNav = () => {
  const names = fullMenu.map((s) => s.section);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    names.forEach((n) => {
      const el = document.getElementById(toId(n));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-0 z-30 bg-white/95 dark:bg-stone-950/95 backdrop-blur-sm border-b border-stone-200 dark:border-stone-800 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 flex gap-1 overflow-x-auto no-scrollbar py-2.5">
        {names.map((name) => {
          const id = toId(name);
          return (
            <button
              key={id}
              onClick={() => {
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`whitespace-nowrap px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
                active === id
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function MenuPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative bg-stone-950 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1400&auto=format&fit=crop')",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-4 mt-8">Full Menu</h1>
          <p className="text-stone-400 text-sm max-w-md mx-auto leading-relaxed">
            Handpicked ingredients. Timeless techniques. Pure perfection in every bite.
          </p>
        </div>
      </div>

      <SectionNav />

      <div className="max-w-3xl mx-auto px-6 py-14">
        <p className="text-center text-xs text-stone-400 dark:text-stone-600 mb-12 leading-relaxed">
          Please inform your server of any allergies or dietary restrictions. Consuming raw or
          undercooked seafood may increase your risk of foodborne illness. Prices subject to change.
        </p>

        {fullMenu.map((section, i) => (
          <Section key={i} section={section} />
        ))}
      </div>
    </div>
  );
}
