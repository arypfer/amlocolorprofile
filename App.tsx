import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BundleShowcase from './components/BundleShowcase';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#09090b] min-h-screen text-white selection:bg-amber-500/30">
      <Navbar />
      <main>
        <Hero />
        <BundleShowcase />
        <Features />
        
        {/* Testimonial Divider */}
        <section className="py-20 bg-zinc-900 border-y border-white/5" id="reviews">
             <div className="max-w-4xl mx-auto px-4 text-center">
                <h3 className="text-2xl md:text-3xl font-medium text-white mb-8">
                    "Gue udah beli puluhan pack preset. Cuma Amlolife yang gue simpen dan pakai terus. Seri Cineva itu magic banget."
                </h3>
                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                        <img src="https://picsum.photos/100/100?random=50" alt="User" />
                    </div>
                    <div className="text-left">
                        <p className="text-white font-bold">Bayu Santoso</p>
                        <p className="text-amber-500 text-sm">Fotografer Profesional</p>
                    </div>
                </div>
             </div>
        </section>

        <Pricing />
      </main>
      <Footer />
      
      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-50">
        <button 
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full bg-amber-500 text-black font-bold py-4 rounded-xl shadow-2xl shadow-amber-500/20 border border-amber-400"
        >
            Beli Sekarang - Rp 99rb
        </button>
      </div>
    </div>
  );
};

export default App;