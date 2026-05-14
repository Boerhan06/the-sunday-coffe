'use client';

import { useState } from 'react';
import Image from 'next/image';
import { menuData } from '@/data/menu';
import { cn } from '@/lib/utils';

const categories = ['All', 'Ngopi', 'Minuman', 'Milkshakes', 'Makan Makan'];

// Category emojis for visual hint
const categoryIcons: Record<string, string> = {
  All: '✦',
  Ngopi: '☕',
  Minuman: '🥤',
  Milkshakes: '🥛',
  'Makan Makan': '🍽️',
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMenu = activeCategory === 'All'
    ? menuData
    : menuData.filter(item => item.category === activeCategory);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="menu" className="py-32 bg-coffee-900/50 overflow-hidden relative">
      {/* Subtle decorative background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-coffee-800/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-coffee-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 space-y-4">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-cream-300/60 mb-2">— Our Offerings —</span>
          <h2 className="text-4xl lg:text-6xl font-black text-cream-100 tracking-tighter text-center uppercase italic">
            Taste our <span className="text-cream-300">Masterpieces</span>
          </h2>
          <p className="text-cream-100/40 text-center max-w-lg font-light text-base">
            Each item is prepared with passion and the finest ingredients to ensure a premium experience.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 border flex items-center gap-2",
                activeCategory === category
                  ? "bg-cream-300 text-coffee-900 border-cream-300 shadow-lg shadow-cream-300/20 scale-105"
                  : "bg-transparent text-cream-100/60 border-coffee-800 hover:border-cream-300/50 hover:text-cream-100"
              )}
            >
              <span>{categoryIcons[category]}</span>
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenu.map((item) => (
            <div
              key={item.id}
              className="group relative bg-coffee-800/20 border border-coffee-800/60 rounded-3xl overflow-hidden hover:border-cream-300/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40"
            >
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-coffee-800 flex items-center justify-center">
                    <span className="text-4xl opacity-30">{categoryIcons[item.category]}</span>
                  </div>
                )}
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent opacity-70" />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cream-100/80 bg-coffee-900/60 backdrop-blur-sm px-3 py-1 rounded-full border border-coffee-700/40">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-lg font-bold text-cream-100 tracking-tight leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-cream-300 font-black text-base whitespace-nowrap">
                    {formatPrice(item.price).replace('Rp', 'Rp ')}
                  </span>
                </div>

                <p className="text-cream-100/50 text-sm leading-relaxed font-light">
                  {item.description}
                </p>

                <div className="pt-2 flex items-center gap-3">
                  <div className="h-px flex-1 bg-coffee-800/80" />
                  <button className="text-cream-300/60 hover:text-cream-300 transition-colors text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                    Details
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
