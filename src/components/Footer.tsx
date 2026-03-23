import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark text-white pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-[0.2em] uppercase">Fusion Bistro</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold">Culinary Excellence</span>
            </div>
            <p className="text-white/50 text-sm font-light leading-relaxed">
              A sanctuary of refined tastes and elegant moments. Join us for an unforgettable journey through the art of fusion cuisine.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.social.instagram} className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={CONTACT_INFO.social.facebook} className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold">Location</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-white/70 text-sm font-light">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70 text-sm font-light">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70 text-sm font-light">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold">Opening Hours</h4>
            <div className="space-y-3">
              {CONTACT_INFO.hours.map((item, index) => (
                <div key={index} className="flex justify-between text-sm font-light">
                  <span className="text-white/50">{item.day}</span>
                  <span className="text-white/70">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold">Newsletter</h4>
            <p className="text-white/50 text-sm font-light">Subscribe to receive updates on seasonal menus and exclusive events.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-transparent border-b border-white/20 py-2 px-0 text-sm w-full focus:border-gold outline-none transition-colors"
              />
              <button type="submit" className="ml-4 text-gold hover:text-white transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder (Realistic Look) */}
        <div className="w-full h-64 bg-white/5 rounded-sm mb-20 overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
            alt="Map Location"
            className="w-full h-full object-cover opacity-30 grayscale group-hover:opacity-50 transition-opacity duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-dark/80 backdrop-blur-md px-8 py-4 border border-gold/30 text-center">
              <MapPin className="w-6 h-6 text-gold mx-auto mb-2" />
              <span className="text-xs uppercase tracking-[0.2em]">View on Google Maps</span>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/30">
          <span>&copy; 2026 Fusion Bistro. All Rights Reserved.</span>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
