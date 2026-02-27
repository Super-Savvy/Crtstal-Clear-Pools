/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Star, CheckCircle2, Droplets, ShieldCheck, Clock, ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-10 bg-pool-blue rounded-full flex items-center justify-center text-white">
            <Droplets size={24} />
          </div>
          <span className={`text-xl font-semibold tracking-tight ${isScrolled ? 'text-zinc-900' : 'text-white'}`}>
            CRYSTAL CLEAR
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-zinc-600 hover:text-pool-blue' : 'text-white/80 hover:text-white'}`}>Services</a>
          <a href="#about" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-zinc-600 hover:text-pool-blue' : 'text-white/80 hover:text-white'}`}>About</a>
          <a href="#reviews" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-zinc-600 hover:text-pool-blue' : 'text-white/80 hover:text-white'}`}>Reviews</a>
        </div>

        <div className="flex items-center gap-6">
          <a href="tel:1-800-POOL-PRO" className={`hidden sm:flex items-center gap-2 text-sm font-semibold ${isScrolled ? 'text-zinc-900' : 'text-white'}`}>
            <Phone size={18} className="text-pool-blue" />
            1-800-POOL-PRO
          </a>
          <button className="bg-pool-blue hover:bg-pool-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-pool-blue/20 active:scale-95">
            Book Service
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1562133567-b6a0a9c7e6eb?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Pool" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 hero-gradient" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-white text-sm font-medium ml-2 tracking-wide uppercase">Top Rated in Miami</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-[1.1] tracking-tight">
            Pristine Water. <br />
            <span className="italic">Effortless</span> Luxury.
          </h1>
          
          <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
            Experience the gold standard in pool maintenance. We handle the chemistry, you enjoy the clarity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-pool-dark px-10 py-4 rounded-full text-lg font-semibold hover:bg-pool-light transition-all shadow-2xl active:scale-95">
              Get a Free Quote
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all active:scale-95">
              View Our Work
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const TrustSection = () => {
  const photos = [
    "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=2062&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=1974&auto=format&fit=crop"
  ];

  return (
    <section id="reviews" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-zinc-900">
              Trusted by over 500+ <br />
              homeowners in the valley.
            </h2>
            <p className="text-zinc-600 text-lg mb-8 max-w-lg">
              Our commitment to reliability and excellence has made us the preferred choice for luxury pool care. We don't just clean pools; we protect your investment.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <ShieldCheck className="text-pool-blue" />, title: "Fully Licensed & Insured", desc: "Your property is protected with our comprehensive coverage." },
                { icon: <Clock className="text-pool-blue" />, title: "Reliability Guaranteed", desc: "If we're late, your next cleaning is on us. No exceptions." },
                { icon: <CheckCircle2 className="text-pool-blue" />, title: "Certified Technicians", desc: "All staff are CPO certified and background checked." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold text-zinc-900">{item.title}</h4>
                    <p className="text-zinc-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {photos.map((url, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className={`rounded-2xl overflow-hidden shadow-xl ${i % 2 === 1 ? 'mt-8' : ''}`}
              >
                <img src={url} alt={`Pool ${i}`} className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-pool-blue font-semibold tracking-widest uppercase text-xs mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-serif text-zinc-900">Comprehensive Care</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Weekly Maintenance", desc: "Full cleaning, chemical balancing, and equipment inspection every single week.", price: "From $149/mo" },
            { title: "Equipment Repair", desc: "Expert diagnostics and repair for pumps, filters, heaters, and automation systems.", price: "Free Estimate" },
            { title: "Acid Washing", desc: "Restore your pool's original brilliance with our safe and effective stain removal.", price: "Custom Quote" }
          ].map((service, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-zinc-100 hover:border-pool-blue/30 hover:bg-zinc-50 transition-all duration-500">
              <h3 className="text-2xl font-serif mb-4 group-hover:text-pool-blue transition-colors text-zinc-900">{service.title}</h3>
              <p className="text-zinc-500 mb-8 leading-relaxed">{service.desc}</p>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-100">
                <span className="font-semibold text-zinc-900">{service.price}</span>
                <button className="text-pool-blue group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Droplets className="text-pool-blue" size={32} />
              <span className="text-2xl font-semibold tracking-tight">CRYSTAL CLEAR</span>
            </div>
            <p className="text-zinc-400 max-w-sm mb-8">
              Providing premium pool services to the most beautiful backyards in the country since 2012.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-pool-blue transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="size-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-pool-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="size-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-pool-blue transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Maintenance Plans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Equipment Repair</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-zinc-400">
              <li>123 Luxury Lane<br />Miami, FL 33101</li>
              <li>hello@crystalpool.com</li>
              <li className="text-white font-semibold">1-800-POOL-PRO</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
          <p>© 2026 Crystal Clear Pools. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-pool-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-pool-blue relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready for a perfect pool?</h2>
            <p className="text-white/80 text-lg mb-12 max-w-xl mx-auto">
              Join hundreds of happy homeowners and let us take the stress out of pool ownership.
            </p>
            <button className="bg-white text-pool-blue px-12 py-5 rounded-full text-xl font-bold hover:bg-zinc-100 transition-all shadow-2xl active:scale-95">
              Get Your Free Estimate
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
