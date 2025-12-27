"use client";
import { motion, useScroll } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const products = [
  { id: "01", name: "Mahak Chai", category: "Signature Division", desc: "Premium blended teas featuring a spectrum of unique flavors.", tag: "Flagship" },
  { id: "02", name: "Pure Vedic Ghee", category: "Dairy Elite", desc: "Traditional granular ghee from Malwa, celebrated for absolute purity.", tag: "Premium" },
  { id: "03", name: "Golden Wheat", category: "Grain Harvest", desc: "Premium grade wheat sourced for superior texture and protein.", tag: "Wholesale" },
  { id: "04", name: "Aged Basmati Rice", category: "Grain Harvest", desc: "Select long-grain varieties aged for distinct aroma and texture.", tag: "Essential" },
  { id: "05", name: "Kashmiri Saffron", category: "Spice Division", desc: "Grade A++ Mongra Saffron, hand-picked for maximum crocin content.", tag: "Luxury" },
  { id: "06", name: "Whole Spices", category: "Commodity Trade", desc: "Sustainably sourced spices processed under 50-year protocols.", tag: "Global" }
];

export default function BadjatyaTradersFinal() {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const currentYear = new Date().getFullYear();
  const yearsOfExp = currentYear - 1975;

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return <div className="bg-[#05070A] min-h-screen" />;

  return (
    <main ref={containerRef} className="bg-[#05070A] text-[#F8FAFC] min-h-screen selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* AURORA BLURS */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40vw] h-[40vw] bg-purple-600/10 blur-[100px] rounded-full" />
      </div>

      <nav className="p-8 md:p-12 flex justify-between items-center relative z-50">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase leading-none">
            BADJATYA <span className="text-indigo-500 italic">TRADERS</span>
          </h1>
          <p className="text-[7px] md:text-[8px] font-bold tracking-[0.5em] text-white/30 uppercase mt-2">Established 1975 • Indore</p>
        </motion.div>
        <div className="text-right">
          <p className="text-[9px] font-black uppercase tracking-widest text-indigo-400">Direct Line</p>
          <a href="tel:9826099115" className="text-xs md:text-sm font-bold tabular-nums hover:text-indigo-300 transition-colors">98260 99115</a>
        </div>
      </nav>

      <section className="px-8 md:px-12 pt-10 pb-32 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-indigo-400 font-bold uppercase tracking-[0.6em] text-[10px] mb-6 italic">5 Decades of Excellence</h2>
              <h3 className="text-[clamp(3.5rem,9vw,10rem)] font-black leading-[0.85] tracking-tighter uppercase mb-12">
                {yearsOfExp} YEARS <br /> <span className="opacity-10 italic">EXPERIENCE.</span>
              </h3>
              <p className="text-lg text-white/40 leading-relaxed max-w-xl font-light border-l border-indigo-500/50 pl-8">
                Operating as a pillar of trust since 1975, Badjatya Traders has defined the standard for premium commodity trading. 
                Led by the Badjatya family, our legacy is built on the purity of our flagship, <span className="text-white font-medium">Mahak Chai</span>.
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col md:flex-row items-center md:items-end gap-8">
              <div className="relative bg-white/5 p-2 rounded-[3rem] border border-white/10 w-full">
                <img src="/founders.jpg" alt="Proprietors" className="rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-1000 w-full" />
                <div className="absolute -bottom-4 -left-4 bg-indigo-600 text-white p-5 rounded-2xl shadow-2xl">
                  <p className="text-2xl font-black italic tracking-tighter">1975</p>
                </div>
              </div>
              <div className="flex flex-col gap-8 pb-6 min-w-max border-l border-white/10 pl-6 self-start md:self-end">
                <div>
                  <p className="text-[8px] font-black uppercase tracking-widest text-indigo-400 mb-1">Proprietor</p>
                  <p className="text-xl font-black uppercase tracking-tight italic leading-none">Nitin <br /> Badjatya</p>
                </div>
                <div>
                  <p className="text-[8px] font-black uppercase tracking-widest text-indigo-400 mb-1">Proprietor</p>
                  <p className="text-xl font-black uppercase tracking-tight italic leading-none">Nitik <br /> Badjatya</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 md:px-12 bg-white/[0.01] border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center md:text-left">
            <span className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.5em]">Trading Portfolio</span>
            <h4 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mt-2">CURATED <span className="text-indigo-500 italic">COMMODITIES.</span></h4>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
            {products.map((p) => (
              <div key={p.id} className="p-10 md:p-14 bg-[#05070A] hover:bg-indigo-500/[0.04] transition-all duration-500 group">
                <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-10">{p.category}</p>
                <h5 className="text-3xl font-black uppercase mb-4 group-hover:text-indigo-300 transition-colors">{p.name}</h5>
                <p className="text-white/30 text-sm leading-relaxed mb-10 font-light">{p.desc}</p>
                <div className="pt-6 border-t border-white/5 text-[9px] font-black uppercase tracking-widest text-white/10 group-hover:text-white/40 transition-colors">{p.tag} GRADE</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 px-8 md:px-12 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-[10px] font-black uppercase tracking-[1em] text-white/20 mb-10">Inquiry Division</p>
          <a href="tel:9826099115" className="text-4xl md:text-8xl font-black tabular-nums tracking-tighter hover:text-indigo-400 transition-all duration-500">
            98260 <span className="text-indigo-500/50">99115</span>
          </a>
          <div className="mt-16 flex flex-col md:flex-row justify-center gap-6 uppercase text-[10px] font-bold tracking-widest">
            <a href="https://wa.me/919826099115" className="px-12 py-5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">WhatsApp Portal</a>
            <a href="mailto:contact@badjatyatraders.com" className="px-12 py-5 bg-white text-black rounded-full hover:bg-indigo-500 hover:text-white transition-all">Corporate Email</a>
          </div>
        </motion.div>
      </section>

      <footer className="py-12 px-12 border-t border-white/5 bg-black/50 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-30 text-[8px] font-black uppercase tracking-[0.5em]">
          <p>© 1975-{currentYear} Badjatya Traders</p>
          <p className="hidden md:block">Indore, Madhya Pradesh</p>
          <p>Legacy Institutional Trading</p>
        </div>
      </footer>
    </main>
  );
}