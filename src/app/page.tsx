import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import heroImage from "@/assets/hero-coffee.png";
import { MenuSection } from "@/components/sections/MenuSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-coffee-800/20 -skew-x-12 transform origin-top" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cream-300/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copywriting */}
          <div className="relative z-10 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coffee-800/50 border border-coffee-700 backdrop-blur-sm">
              <Star className="h-4 w-4 text-cream-300 fill-cream-300" />
              <span className="text-xs font-bold text-cream-300 uppercase tracking-widest">Premium Coffee Experience</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black text-cream-100 leading-[0.9] tracking-tighter">
              THE <span className="text-cream-300 italic">PERFECT</span> <br /> BREW.
            </h1>
            
            <p className="text-lg text-cream-100/60 max-w-lg leading-relaxed font-light">
              Elevate your morning ritual with our meticulously sourced beans and artisan brewing techniques. Every cup is a masterpiece of flavor and aroma.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group bg-cream-300 text-coffee-900 px-10 py-5 rounded-full font-black text-lg hover:bg-cream-200 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-cream-300/20 hover:scale-105 active:scale-95">
                Explore Menu
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 rounded-full font-bold text-lg text-cream-100 border border-cream-300/20 hover:bg-cream-300/5 transition-all flex items-center justify-center">
                Our Story
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-8 border-t border-coffee-800">
              <div>
                <p className="text-3xl font-black text-cream-100 tracking-tighter">15+</p>
                <p className="text-xs text-coffee-500 uppercase tracking-widest font-bold">Blends</p>
              </div>
              <div className="w-px h-10 bg-coffee-800" />
              <div>
                <p className="text-3xl font-black text-cream-100 tracking-tighter">20k+</p>
                <p className="text-xs text-coffee-500 uppercase tracking-widest font-bold">Happy Clients</p>
              </div>
              <div className="w-px h-10 bg-coffee-800" />
              <div>
                <p className="text-3xl font-black text-cream-100 tracking-tighter">4.9</p>
                <p className="text-xs text-coffee-500 uppercase tracking-widest font-bold">Rating</p>
              </div>
            </div>
          </div>

          {/* Right: Image Space */}
          <div className="relative z-10 animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto group">
              {/* Image Frame */}
              <div className="absolute inset-0 border-2 border-cream-300/20 translate-x-6 translate-y-6 rounded-3xl transition-transform group-hover:translate-x-4 group-hover:translate-y-4 duration-500" />
              <div className="absolute inset-0 bg-coffee-800 rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
                <Image 
                  src={heroImage}
                  alt="Premium Coffee Brewing"
                  fill
                  className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-coffee-800/90 backdrop-blur-md border border-coffee-700 p-6 rounded-2xl shadow-xl animate-bounce-slow">
                <p className="text-cream-300 text-xs font-bold uppercase tracking-widest mb-1">Morning Special</p>
                <p className="text-cream-100 font-bold text-xl tracking-tight">Artisan V60 Pour Over</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-12 bg-gradient-to-b from-cream-300/50 to-transparent" />
          <span className="text-[10px] text-cream-300 uppercase tracking-[0.3em] font-bold">Scroll</span>
        </div>
      </section>

      {/* Menu Section */}
      <MenuSection />

      {/* About Section */}
      <AboutSection />

      {/* Testimonials Section */}
      <TestimonialsSection />
    </div>
  );
}
