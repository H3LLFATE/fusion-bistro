import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Clock, ChevronRight } from 'lucide-react';

export default function Reservations() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    email: '',
    requests: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert('Reservation request received. Our concierge will contact you shortly to confirm.');
  };

  return (
    <section id="reservations" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="luxury-subheading">Table Booking</span>
            <h2 className="luxury-heading mb-8">Secure Your <br />Experience</h2>
            <p className="text-dark/60 font-light leading-relaxed mb-12">
              For parties larger than 8 guests, please contact our events team directly at events@fusionbistro.com or call us at +1 (212) 555-0198.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-paper rounded-full">
                  <Calendar className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-display text-lg mb-1">Select Date</h4>
                  <p className="text-xs text-dark/50 uppercase tracking-widest">Available 7 days a week</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-paper rounded-full">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-display text-lg mb-1">Choose Time</h4>
                  <p className="text-xs text-dark/50 uppercase tracking-widest">Lunch & Dinner Service</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-paper rounded-full">
                  <Users className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-display text-lg mb-1">Party Size</h4>
                  <p className="text-xs text-dark/50 uppercase tracking-widest">Intimate to Large Groups</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-paper p-8 md:p-12 rounded-sm shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-dark/50">Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors"
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-dark/50">Time</label>
                  <select
                    required
                    className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors"
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  >
                    <option value="">Select Time</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-dark/50">Number of Guests</label>
                <select
                  className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors"
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-dark/50">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-dark/50">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-dark/50">Special Requests</label>
                <textarea
                  placeholder="Allergies, special occasions, etc."
                  className="w-full bg-white border-b border-dark/10 py-3 px-4 focus:border-gold outline-none transition-colors h-24 resize-none"
                  onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-dark text-white text-xs uppercase tracking-[0.3em] hover:bg-gold transition-colors duration-500 flex items-center justify-center group"
              >
                Confirm Reservation
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
