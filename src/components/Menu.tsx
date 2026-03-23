import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const categories: MenuItem['category'][] = ['Starters', 'Mains', 'Desserts', 'Drinks'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('Starters');

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="luxury-subheading">Culinary Selection</span>
          <h2 className="luxury-heading">The Menu</h2>
        </motion.div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-8 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs uppercase tracking-[0.3em] pb-2 transition-all duration-300 relative ${
              activeCategory === cat ? 'text-gold' : 'text-dark/40 hover:text-dark'
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
              />
            )}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
          >
            {filteredItems.map((item) => (
              <div key={item.id} className="group">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-display text-xl group-hover:text-gold transition-colors duration-300 flex items-center">
                    {item.name}
                    {item.isChefSpecial && (
                      <span className="ml-3 text-[8px] uppercase tracking-widest bg-gold/10 text-gold px-2 py-0.5 rounded-full">
                        Chef's Special
                      </span>
                    )}
                  </h3>
                  <span className="font-serif text-lg text-gold">{item.price}</span>
                </div>
                <div className="w-full h-[1px] bg-dark/5 mb-3" />
                <p className="text-dark/60 text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Featured Section */}
      <div className="mt-24 bg-paper p-12 md:p-20 rounded-sm relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="luxury-subheading">Daily Highlight</span>
            <h3 className="font-display text-3xl md:text-4xl mb-6">Chef's Signature Experience</h3>
            <p className="text-dark/70 mb-8 font-light leading-relaxed">
              Indulge in our curated 7-course tasting menu, featuring the season's finest ingredients and exclusive wine pairings.
            </p>
            <button className="px-8 py-3 bg-dark text-white text-[10px] uppercase tracking-[0.2em] hover:bg-gold transition-colors duration-300">
              View Tasting Menu
            </button>
          </div>
          <div className="aspect-video">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
              alt="Signature Dish"
              className="w-full h-full object-cover rounded-sm"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -z-0" />
      </div>
    </section>
  );
}
