import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Calendar, Tag } from "lucide-react";
import { exhibitionsData } from "../data/exhibitions.ts";

export default function ExhibitionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const exhibition = exhibitionsData.find((ex) => ex.slug === slug);

  if (!exhibition) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-display uppercase tracking-widest mb-8">Sergi Bulunamadı</h1>
        <Link to="/sergiler" className="text-xs uppercase tracking-widest border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-all">
          Sergilere Geri Dön
        </Link>
      </div>
    );
  }

  const otherExhibitions = exhibitionsData.filter((ex) => ex.slug !== slug).slice(0, 2);

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link to="/sergiler" className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Tüm Sergilere Geri Dön</span>
          </Link>
        </motion.div>

        {/* Header Unit */}
        <header className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[120px] md:text-[200px] font-bold text-white/[0.03] leading-none -mb-8 md:-mb-12 tracking-tighter italic select-none font-display"
              >
                {exhibition.year}
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-tight relative z-10"
              >
                {exhibition.title}
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-10"
              >
                <div className="flex gap-4 items-start">
                  <div className="mt-1 opacity-40"><Tag size={16} /></div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Tür</span>
                    <span className="text-sm font-medium">{exhibition.type} Sergi</span>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1 opacity-40"><MapPin size={16} /></div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Mekan</span>
                    <span className="text-sm font-medium">{exhibition.gallery} / {exhibition.city}</span>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1 opacity-40"><Calendar size={16} /></div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Tarih</span>
                    <span className="text-sm font-medium">{exhibition.date}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="aspect-[21/9] w-full overflow-hidden mb-24 border border-white/5 bg-zinc-900"
        >
          <img src={exhibition.heroImage} alt={exhibition.title} className="w-full h-full object-cover" />
        </motion.div>

        {/* Description & Detail Gallery */}
        <div className="grid md:grid-cols-12 gap-20 items-start mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4"
          >
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-8">Kavramsal Çerçeve</h2>
            <p className="text-white/60 text-lg font-light leading-relaxed">
              {exhibition.description}
            </p>
          </motion.div>

          <div className="md:col-span-8 flex flex-col gap-12">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30">Sergiden Bir Seçki</h2>
            <div className="overflow-x-auto no-scrollbar flex gap-8 pb-4">
              {exhibition.galleryImages.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="w-full md:w-[450px] aspect-[4/5] shrink-0 overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
                >
                  <img src={img} alt="Exhibition work" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Exhibitions */}
        <section className="border-t border-white/10 pt-24">
          <h2 className="text-3xl font-display font-medium uppercase tracking-tight mb-16">Diğer Sergiler</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {otherExhibitions.map((ex) => (
              <Link 
                key={ex.slug} 
                to={`/sergiler/${ex.slug}`}
                className="group flex flex-col gap-6"
              >
                <div className="aspect-video overflow-hidden border border-white/5 relative">
                  <img src={ex.heroImage} alt={ex.title} className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">{ex.year} • {ex.type}</span>
                  <h3 className="text-2xl font-display font-medium uppercase tracking-tight group-hover:text-white transition-colors">{ex.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
