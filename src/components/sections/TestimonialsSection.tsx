'use client';

import { useState, useEffect } from 'react';
import { testimonialsData } from '@/data/testimonials';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-coffee-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-cream-100 tracking-tighter uppercase italic">
            What they <span className="text-cream-300">Say</span>
          </h2>
          <p className="text-cream-100/40 font-light">Join our community of satisfied coffee lovers.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -50 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="absolute w-full"
            >
              <div className="bg-coffee-800/20 border border-coffee-800 p-10 lg:p-16 rounded-[3rem] relative overflow-hidden">
                <Quote className="absolute top-10 left-10 h-16 w-16 text-cream-300/10 -rotate-12" />
                
                <div className="relative z-10 flex flex-col items-center text-center space-y-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  <p className="text-xl lg:text-2xl text-cream-100 font-light italic leading-relaxed">
                    "{testimonialsData[currentIndex].content}"
                  </p>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-cream-300 tracking-tight">
                      {testimonialsData[currentIndex].name}
                    </h3>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-coffee-500">
                      {testimonialsData[currentIndex].role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "h-2 transition-all duration-500 rounded-full",
                currentIndex === index ? "w-8 bg-cream-300" : "w-2 bg-coffee-800 hover:bg-coffee-700"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
