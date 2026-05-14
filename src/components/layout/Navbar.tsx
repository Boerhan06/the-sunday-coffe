'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Coffee, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed w-full z-50 transition-all duration-500 ease-in-out",
        isScrolled 
          ? "bg-coffee-900/80 backdrop-blur-lg border-b border-coffee-800 py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-32 h-16 group-hover:scale-105 transition-transform duration-300">
              <Image 
                src="/logo.png" 
                alt="The Sunday Cafe Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} 
                className="text-sm font-medium text-cream-100/80 hover:text-cream-300 transition-colors tracking-wide"
              >
                {item}
              </Link>
            ))}
            <button className="bg-cream-300 text-coffee-900 px-8 py-3 rounded-full font-bold text-sm hover:bg-cream-200 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-cream-300/10">
              Book a Table
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-cream-100 p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-coffee-900 z-[-1] md:hidden transition-transform duration-500",
        isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
      )}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {['Home', 'Menu', 'About', 'Contact'].map((item) => (
            <Link 
              key={item}
              href={item === 'Home' ? '/' : `#${item.toLowerCase()}`} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-3xl font-bold text-cream-100 hover:text-cream-300 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
