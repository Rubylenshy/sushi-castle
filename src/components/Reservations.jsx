import React, { useState } from 'react';
import { Icon } from '@iconify/react';

export const Reservations = () => {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    guests: '2',
    date: '',
    time: '7:00 PM',
    name: '',
    email: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFindTable = () => {
    if (!formData.date) {
      alert('Please select a date');
      return;
    }
    setShowModal(true);
  };

  const handleSubmitReservation = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"></circle></svg>';
    
    setTimeout(() => {
      setIsSubmitted(true);
      setTimeout(() => {
        setFormData({ guests: '2', date: '', time: '7:00 PM', name: '', email: '', phone: '' });
        setIsSubmitted(false);
        setShowModal(false);
        btn.disabled = false;
        btn.textContent = 'Confirm Booking';
      }, 2000);
    }, 1500);
  };

  const ds = formData.date 
    ? new Date(formData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'Date';

  return (
    <section id="exclusive" className="py-24 bg-stone-100 dark:bg-stone-900 border-y border-stone-300 dark:border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 dark:text-gold-500 text-xs font-bold uppercase tracking-widest">
            Exclusive Dining
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-950 dark:text-white tracking-tight mt-3 mb-6">
            Choose Your Journey
          </h2>
          <div className="w-px h-12 bg-gradient-to-b from-gold-500 dark:from-gold-500 to-transparent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 border border-stone-300 dark:border-white/5 hover:border-stone-400 dark:hover:border-white/10 bg-white dark:bg-stone-950/50 transition-all duration-300 rounded-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-serif text-stone-950 dark:text-white mb-2">Casual Dining</h3>
                <p className="text-gold-500 dark:text-gold-500 text-sm font-bold">$45 per person</p>
              </div>
              <Icon icon="solar:hamburger-menu-linear" className="text-3xl text-gold-500 dark:text-gold-500" />
            </div>
            <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed mb-8 min-h-[48px]">
              Enjoy our curated menu in a relaxed atmosphere with friends and family.
            </p>
            <ul className="space-y-4 mb-8 border-t border-stone-300 dark:border-white/5 pt-8 text-stone-600 dark:text-stone-400 text-sm">
              <li className="flex gap-2">
                <span>✓</span>
                <span>4-course selection</span>
              </li>
              <li className="flex gap-2">
                <span>✓</span>
                <span>Beverage pairing options</span>
              </li>
              <li className="flex gap-2">
                <span>✓</span>
                <span>2-hour seating</span>
              </li>
            </ul>
            <button onClick={handleFindTable} className="w-full py-3 border border-stone-400 dark:border-white/20 text-stone-950 dark:text-white text-xs font-bold uppercase tracking-widest hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 transition-colors rounded">
              Reserve Table
            </button>
          </div>

          <div className="relative p-8 border border-gold-600/50 dark:border-gold-500/30 bg-stone-950 dark:bg-stone-950 transition-all duration-300 transform md:-translate-y-4 shadow-[0_0_50px_-12px_rgba(212,175,55,0.3)] dark:shadow-[0_0_50px_-12px_rgba(212,175,55,0.1)] rounded-lg">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-gold-500 dark:bg-gold-500 text-stone-950 dark:text-stone-950 text-[10px] uppercase tracking-widest font-bold rounded-full">
              Most Popular
            </div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-serif text-white dark:text-white mb-2">Omakase Experience</h3>
                <p className="text-gold-500 dark:text-gold-500 text-sm font-bold">$155 per person</p>
              </div>
              <Icon icon="solar:crown-linear" className="text-3xl text-gold-500 dark:text-gold-500" />
            </div>
            <p className="text-stone-400 dark:text-stone-400 text-sm leading-relaxed mb-8 min-h-[48px]">
              Immerse yourself in the art of omakase with our head chef's personal selection.
            </p>
            <ul className="space-y-4 mb-8 border-t border-white/10 dark:border-white/10 pt-8 text-stone-400 dark:text-stone-400 text-sm">
              <li className="flex gap-2">
                <span>✓</span>
                <span>8-12 piece chef's selection</span>
              </li>
              <li className="flex gap-2">
                <span>✓</span>
                <span>Premium sake flight</span>
              </li>
              <li className="flex gap-2">
                <span>✓</span>
                <span>Exclusive counter seating</span>
              </li>
              <li className="flex gap-2">
                <span>✓</span>
                <span>Chef interaction</span>
              </li>
            </ul>
            <button onClick={handleFindTable} className="w-full py-3 bg-gold-500 dark:bg-gold-500 text-stone-950 dark:text-stone-950 text-xs font-bold uppercase tracking-widest hover:bg-white dark:hover:bg-white transition-colors rounded">
              Reserve Table
            </button>
          </div>
        </div>
      </div>

      {/* Reservation Form Section */}
      <section id="reservations" className="py-32 relative mt-16 bg-white dark:bg-stone-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-serif text-stone-950 dark:text-white mb-6 tracking-tight">
            Reserve a Seat
          </h2>
          <p className="text-stone-600 dark:text-stone-400 mb-10 text-lg">
            Omakase seating is limited to 8 guests per service.
          </p>

          <form className="bg-stone-50 dark:bg-stone-925 border border-stone-300 dark:border-white/10 p-2 rounded-full max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-2">
            <div className="w-full relative px-4 py-3 border-b md:border-b-0 md:border-r border-stone-300 dark:border-white/10 flex items-center gap-3">
              <Icon icon="solar:users-group-rounded-linear" className="text-stone-600 dark:text-stone-500 text-lg" />
              <select
                name="guests"
                value={formData.guests}
                onChange={handleInputChange}
                className="bg-transparent w-full text-sm text-stone-950 dark:text-white outline-none appearance-none cursor-pointer"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
                <option value="8">8 Guests</option>
              </select>
            </div>
            <div className="w-full relative px-4 py-3 border-b md:border-b-0 md:border-r border-stone-300 dark:border-white/10 flex items-center gap-3">
              <Icon icon="solar:calendar-linear" className="text-stone-600 dark:text-stone-500 text-lg" />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="bg-transparent w-full text-sm text-stone-950 dark:text-stone-300 outline-none"
              />
            </div>
            <div className="w-full relative px-4 py-3 flex items-center gap-3">
              <Icon icon="solar:clock-circle-linear" className="text-stone-600 dark:text-stone-500 text-lg" />
              <select
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="bg-transparent w-full text-sm text-stone-950 dark:text-white outline-none appearance-none cursor-pointer"
              >
                <option value="5:00 PM">5:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
                <option value="7:00 PM">7:00 PM</option>
                <option value="8:00 PM">8:00 PM</option>
                <option value="9:00 PM">9:00 PM</option>
                <option value="10:00 PM">10:00 PM</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleFindTable}
              className="w-full md:w-auto px-8 py-3 bg-stone-950 dark:bg-white text-white dark:text-stone-950 rounded-full font-bold uppercase tracking-wider text-xs hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors whitespace-nowrap"
            >
              Find Table
            </button>
          </form>
        </div>
      </section>

      {/* Reservation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-stone-950/90 dark:bg-stone-950/90 backdrop-blur-sm transition-opacity opacity-100"
            onClick={() => setShowModal(false)}
          ></div>
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
              <div className="relative transform overflow-hidden rounded-xl bg-stone-925 dark:bg-stone-925 border border-white/5 dark:border-white/5 text-left shadow-2xl transition-all duration-300 ease-out sm:my-8 sm:w-full sm:max-w-md opacity-100 translate-y-0 scale-100">
                {!isSubmitted ? (
                  <>
                    <div className="px-6 py-8">
                      <h3 className="text-2xl font-serif text-white dark:text-white mb-2">
                        Confirm Your Reservation
                      </h3>
                      <p className="text-gold-500 dark:text-gold-500 font-bold mb-6">
                        {ds} at {formData.time}, {formData.guests} {parseInt(formData.guests) === 1 ? 'Guest' : 'Guests'}
                      </p>

                      <form onSubmit={handleSubmitReservation} className="space-y-4">
                        <input
                          type="text"
                          name="name"
                          placeholder="Full Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                        />
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                        />
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-stone-900 dark:bg-stone-900 border border-stone-800 dark:border-stone-800 rounded px-4 py-3 text-white dark:text-white text-sm placeholder-stone-600 dark:placeholder-stone-600 focus:outline-none focus:border-gold-500 dark:focus:border-gold-500"
                        />

                        <div className="flex gap-3 pt-6">
                          <button
                            type="button"
                            onClick={() => setShowModal(false)}
                            className="flex-1 py-3 border border-white/20 dark:border-white/20 text-white dark:text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 dark:hover:bg-white/10 transition-colors rounded"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-3 bg-white dark:bg-white text-stone-950 dark:text-stone-950 text-xs font-bold uppercase tracking-widest hover:bg-stone-200 dark:hover:bg-stone-200 transition-colors rounded"
                          >
                            Confirm Booking
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-fade-in">
                    <Icon icon="solar:check-circle-bold" className="text-6xl text-emerald-500 dark:text-emerald-500 mb-4" />
                    <h3 className="text-xl font-serif text-white dark:text-white mb-2">
                      Reservation Confirmed!
                    </h3>
                    <p className="text-stone-400 dark:text-stone-400 text-sm">
                      We look forward to welcoming you to SushiCastle.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
