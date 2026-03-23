import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80"
          alt="Fusion Bistro Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <span className="luxury-subheading block mb-6">Welcome to Fusion Bistro</span>
          <h1 className="luxury-heading text-white mb-8">
            A Symphony of <br />
            <span className="italic">Flavors & Elegance</span>
          </h1>
          <p className="text-white/80 max-w-xl mx-auto mb-12 font-light tracking-wide leading-relaxed">
            Experience the exquisite harmony of European techniques and Asian inspirations in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#menu"
              className="px-10 py-4 bg-gold text-white text-xs uppercase tracking-[0.2em] hover:bg-gold-light transition-colors duration-300"
            >
              Explore Menu
            </a>
            <a
              href="#reservations"
              className="px-10 py-4 border border-white text-white text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-dark transition-all duration-300"
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
