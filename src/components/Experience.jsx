import React from 'react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-stone-50 dark:bg-stone-925 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-stone-100 dark:from-stone-900 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-950 dark:text-white mb-4">
            The Castle Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {/* Large Item */}
          <div className="md:col-span-2 md:row-span-2 group relative rounded-2xl overflow-hidden border border-white/5 dark:border-white/5">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 dark:opacity-60 group-hover:opacity-80 dark:group-hover:opacity-80"
              alt="Chef"
            />
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/90 dark:from-black/90 to-transparent">
              <h3 className="text-2xl font-serif text-white dark:text-white mb-2">Master Craftsmanship</h3>
              <p className="text-stone-300 dark:text-stone-300 text-sm">
                Each piece is a testament to years of dedication and precision
              </p>
            </div>
          </div>

          {/* Small Item 1 */}
          <div className="group relative rounded-2xl overflow-hidden border border-white/5 dark:border-white/5 bg-stone-900 dark:bg-stone-900">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="font-serif text-xl text-white dark:text-white mb-2">Premium Grade</h3>
                <p className="text-stone-400 dark:text-stone-400 text-xs">
                  Only the finest ingredients from trusted sources worldwide
                </p>
              </div>
            </div>
          </div>

          {/* Small Item 2 */}
          <div className="group relative rounded-2xl overflow-hidden border border-white/5 dark:border-white/5">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 dark:opacity-70"
              alt="Sake"
            />
            <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/90 dark:from-black/90 to-transparent">
              <h3 className="font-serif text-white dark:text-white">Authentic Experience</h3>
              <p className="text-stone-300 dark:text-stone-300 text-xs">Paired with premium sake</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
