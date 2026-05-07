import { motion } from "motion/react";

export default function Artist() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6 block">Hakkında</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold leading-none mb-12 uppercase tracking-tighter">
            Emre <br /> Altuntop
          </h1>
          <div className="space-y-6 text-white/60 font-light text-lg leading-relaxed">
            <p>
              1988 İstanbul doğumlu Emre Altuntop, Mimar Sinan Güzel Sanatlar Üniversitesi Resim bölümünden dereceyle mezun oldu. Sanatçının eserleri, dış dünyayı taklit etmek yerine, içsel deneyimleri ve kavramsal derinliği merkeze alır.
            </p>
            <p>
              Altuntop'un stili, 'Kontrollü Kaos' olarak tanımlanabilir. Katmanlı dokular, cesur fırça hamleleri ve monokrom palet ile başlayan eserleri, ansızın patlayan canlı renklerle hayat bulur. Bu zıtlık, modern insanın karmaşık ruh halini temsil eder.
            </p>
            <p>
              Bugüne kadar Berlin, Londra ve İstanbul'da dokuz kişisel sergi açan sanatçı, çalışmalarına İstanbul'daki atölyesinde devam etmektedir.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-10">
            <div>
              <p className="text-white text-3xl font-display mb-2">12+</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">Yıllık Deneyim</p>
            </div>
            <div>
              <p className="text-white text-3xl font-display mb-2">150+</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">Orijinal Eser</p>
            </div>
            <div>
              <p className="text-white text-3xl font-display mb-2">9</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">Kişisel Sergi</p>
            </div>
            <div>
              <p className="text-white text-3xl font-display mb-2">24</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">Karma Sergi</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1000" 
              alt="Emre Altuntop" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-white/20 hidden md:block" />
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.4em] italic mb-2">"Renk, ruhun penceresidir."</p>
            <p className="text-[10px] opacity-40 uppercase tracking-widest">— Emre Altuntop</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
