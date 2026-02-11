import React from 'react';
import { Icon } from '@iconify/react';

export const Footer = () => {
  return (
    <footer className="border-t border-stone-300 dark:border-white/5 bg-white dark:bg-stone-950 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-2xl text-stone-950 dark:text-white block mb-6">
              SushiCastle
            </span>
            <p className="text-xs text-stone-600 dark:text-stone-500 leading-relaxed">
              Where tradition meets refinement. Experience authentic Japanese omakase in an atmosphere of understated elegance.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-950 dark:text-white mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs text-stone-600 dark:text-stone-500">
              <li>
                <a href="#menu" className="hover:text-stone-950 dark:hover:text-white transition-colors">Menu</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-stone-950 dark:hover:text-white transition-colors">Experiences</a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-stone-950 dark:hover:text-white transition-colors">Reservations</a>
              </li>
              <li>
                <a href="#" className="hover:text-stone-950 dark:hover:text-white transition-colors">About Us</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-950 dark:text-white mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-xs text-stone-600 dark:text-stone-500">
              <li>
                <a href="tel:+1234567890" className="hover:text-stone-950 dark:hover:text-white transition-colors">+1 (234) 567-890</a>
              </li>
              <li>
                <a href="mailto:info@sushicastle.com" className="hover:text-stone-950 dark:hover:text-white transition-colors">info@sushicastle.com</a>
              </li>
              <li className="text-stone-600 dark:text-stone-600">
                123 Culinary Lane, Tokyo District
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white dark:text-white mb-6">
              Hours
            </h4>
            <ul className="space-y-3 text-xs text-stone-500 dark:text-stone-500">
              <li>Tuesday – Thursday: 5 PM – 11 PM</li>
              <li>Friday – Saturday: 5 PM – 12 AM</li>
              <li>Sunday: 5 PM – 10 PM</li>
              <li className="text-stone-600 dark:text-stone-600">Monday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-stone-300 dark:border-white/5 text-[10px] text-stone-600 dark:text-stone-600 uppercase tracking-wider">
          <p>© 2024 SushiCastle Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-950 dark:hover:text-stone-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-950 dark:hover:text-stone-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-stone-950 dark:hover:text-stone-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
