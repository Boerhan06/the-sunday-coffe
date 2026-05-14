'use client';

import { Coffee, Wifi, CheckCircle, CigaretteOff, Accessibility, Utensils } from 'lucide-react';

const facilities = [
  { icon: Utensils, label: "Dine-in" },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: CheckCircle, label: "Mushola Bersih" },
  { icon: CigaretteOff, label: "Area Bebas Asap" },
  { icon: Accessibility, label: "Akses Kursi Roda" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-coffee-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Copywriting */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-xs font-black text-cream-300 uppercase tracking-[0.3em] border-b-2 border-cream-300/20 pb-2">
                Our Vibe
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-black text-cream-100 tracking-tighter leading-tight italic">
              A SANCTUARY FOR <br /> 
              <span className="text-cream-300">THOUGHTS & SOULS.</span>
            </h2>
            
            <div className="space-y-6 text-cream-100/60 text-lg font-light leading-relaxed max-w-xl">
              <p>
                The Sunday dirancang sebagai pelarian dari hiruk-pikuk kota. Kami menawarkan suasana yang tenang dan estetik, sempurna untuk kencan romantis atau sesi <span className="text-cream-100 font-medium">Work From Cafe</span> yang produktif.
              </p>
              <p className="border-l-4 border-cream-300/30 pl-6 italic bg-coffee-800/20 py-4 rounded-r-2xl">
                "Di sini, Anda bisa fokus sepenuhnya pada pekerjaan atau pasangan Anda tanpa gangguan pengamen atau kebisingan jalanan."
              </p>
            </div>
          </div>

          {/* Right: Facilities Grid */}
          <div className="bg-coffee-800/20 border border-coffee-800 p-10 lg:p-16 rounded-[3rem] relative overflow-hidden group">
            {/* Background Accent */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cream-300/5 rounded-full blur-3xl group-hover:bg-cream-300/10 transition-colors duration-700" />
            
            <h3 className="text-xl font-bold text-cream-100 mb-10 tracking-tight flex items-center gap-3">
              <Coffee className="text-cream-300 h-5 w-5" />
              Our Facilities
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {facilities.map((item, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center gap-4 p-6 rounded-2xl border border-transparent hover:border-cream-300/20 hover:bg-coffee-800/40 transition-all duration-500 group/icon"
                >
                  <div className="p-4 rounded-xl bg-coffee-800 text-cream-300 group-hover/icon:scale-110 group-hover/icon:rotate-6 transition-transform duration-500 shadow-lg">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-cream-100/40 text-center group-hover/icon:text-cream-300 transition-colors">
                    {item.label}
                  </span>
                </div>
              ))}
              
              {/* Extra Slot/CTA */}
              <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-dashed border-coffee-700 opacity-40">
                <span className="text-[10px] font-bold uppercase tracking-tighter text-cream-100/40 text-center">
                  & More
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
