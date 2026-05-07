import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { exhibitionsData } from "../data/exhibitions.ts";

export default function Exhibitions() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-5xl mx-auto">
        <header className="mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-4 block font-bold"
          >
            Geçmiş ve Gelecek
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none"
          >
            Sergiler
          </motion.h1>
        </header>

        <div className="space-y-0">
          {exhibitionsData.map((ex, i) => (
            <motion.div
              key={ex.slug}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group border-t border-white/10 py-12 flex flex-col md:flex-row gap-8 items-start md:items-center hover:bg-white/[0.02] px-4 transition-colors cursor-default"
            >
              <div className="text-5xl md:text-8xl font-display font-bold opacity-10 group-hover:opacity-100 group-hover:text-white/20 transition-all md:w-56 shrink-0 italic">
                {ex.year}
              </div>
              
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block font-semibold">{ex.type} Sergi</span>
                <h3 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight mb-3">
                  {ex.title}
                </h3>
                <div className="flex gap-4 items-center text-xs opacity-40 uppercase tracking-widest font-medium">
                  <span>{ex.gallery}</span>
                  <div className="w-1 h-1 rounded-full bg-white/40" />
                  <span>{ex.city}</span>
                </div>
              </div>

              <div className="pt-4 md:pt-0">
                <Link 
                  to={`/sergiler/${ex.slug}`}
                  className="text-[10px] uppercase tracking-[0.3em] font-bold border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all block whitespace-nowrap"
                >
                  Detaylar
                </Link>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </div>
  );
}
