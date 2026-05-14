import { Coffee, MapPin, Clock, MessageSquare, Info } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer id="contact" className="bg-coffee-900 border-t border-coffee-800 pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          
          {/* Left Column: Info & CTA */}
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <div className="relative w-40 h-20 group-hover:scale-105 transition-transform duration-300">
                <Image 
                  src="/logo.png" 
                  alt="The Sunday Cafe Logo" 
                  fill 
                  className="object-contain opacity-90"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-full bg-coffee-800 text-cream-300 group-hover:bg-cream-300 group-hover:text-coffee-900 transition-colors">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-coffee-500 mb-1">Our Address</h4>
                  <p className="text-cream-100 text-lg font-medium">Jl. Jendral Sudirman No. 124, Purwakarta</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-full bg-coffee-800 text-cream-300 group-hover:bg-cream-300 group-hover:text-coffee-900 transition-colors">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-coffee-500 mb-1">Opening Hours</h4>
                  <p className="text-cream-100 text-lg font-medium">Setiap Hari, 11:00 WIB - Selesai</p>
                </div>
              </div>
            </div>

            {/* Tip Box */}
            <div className="relative p-6 bg-cream-300/10 border border-cream-300/20 rounded-3xl overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:rotate-12 transition-transform">
                <Info className="h-8 w-8 text-cream-300" />
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cream-300 mt-2 animate-pulse" />
                </div>
                <p className="text-cream-100 text-sm leading-relaxed">
                  <span className="font-bold text-cream-300">Tip Pengunjung:</span> Waktu terbaik dan paling aman untuk parkir adalah jam <span className="font-bold underline decoration-cream-300/50">16.00 WIB</span>.
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/message/NQBJUYJSEG3MC1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full p-6 bg-cream-300 text-coffee-900 rounded-[2rem] font-black text-xl hover:bg-cream-200 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-cream-300/10 group"
            >
              <span>Reserve via WhatsApp</span>
              <div className="bg-coffee-900 p-3 rounded-full text-cream-300 group-hover:rotate-12 transition-transform">
                <MessageSquare className="h-6 w-6" />
              </div>
            </a>
          </div>

          {/* Right Column: Google Maps */}
          <div className="relative h-[450px] w-full group">
            {/* Map Frame Decor */}
            <div className="absolute inset-0 border border-cream-300/10 -translate-x-4 translate-y-4 rounded-[2.5rem] transition-transform group-hover:-translate-x-2 group-hover:translate-y-2 duration-700" />
            
            <div className="h-full w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-black/50 border border-coffee-800 relative z-10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.535443217436!2d107.44149027419163!3d-6.551694964043606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e690f005086915d%3A0x28639250005d5d5d!2sThe%20Sunday%20Cafe!5e0!3m2!1sen!2sid!4v1715530000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="pt-12 border-t border-coffee-800 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-coffee-500 text-sm font-medium italic">
              &copy; {new Date().getFullYear()} The Sunday Coffee Purwakarta. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[10px] font-black uppercase tracking-widest text-coffee-500 hover:text-cream-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-[10px] font-black uppercase tracking-widest text-coffee-500 hover:text-cream-300 transition-colors">Terms of Service</a>
            </div>
          </div>

          {/* Removed Social Icons */}
          <div></div>
        </div>
      </div>
    </footer>
  );
}
