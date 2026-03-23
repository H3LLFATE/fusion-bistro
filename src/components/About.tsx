import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="section-padding bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="luxury-subheading">Our Story</span>
            <h2 className="luxury-heading mb-8">The Art of <br />Fusion Dining</h2>
            <div className="space-y-6 text-dark/70 leading-relaxed font-light">
              <p>
                Founded in 2015, Fusion Bistro was born from a passion for bridging culinary worlds. Our philosophy is simple: to marry the refined techniques of European gastronomy with the vibrant, soul-stirring flavors of Asian heritage.
              </p>
              <p>
                Every dish is a carefully composed masterpiece, crafted by our world-class chefs who draw inspiration from the bustling markets of Tokyo to the Michelin-starred kitchens of Paris.
              </p>
              <p>
                In our modern, minimalist space, we invite you to slow down and savor the moment. Warm lighting, elegant decor, and impeccable service set the stage for an unforgettable dining journey.
              </p>
            </div>
            <div className="mt-12 flex items-center space-x-8">
              <div>
                <span className="block text-3xl font-display text-gold">10+</span>
                <span className="text-[10px] uppercase tracking-widest text-dark/50">Years of Excellence</span>
              </div>
              <div className="w-[1px] h-12 bg-dark/10" />
              <div>
                <span className="block text-3xl font-display text-gold">25+</span>
                <span className="text-[10px] uppercase tracking-widest text-dark/50">Signature Dishes</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
                alt="Exquisite Plating"
                className="w-full h-full object-cover rounded-sm shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 border border-gold/20 -z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gold/5 -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
