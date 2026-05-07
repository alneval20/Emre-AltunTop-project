import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { MoveRight, ExternalLink } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const parallaxX = useTransform(smoothX, [-500, 500], [-40, 40]);
  const parallaxY = useTransform(smoothY, [-500, 500], [-40, 40]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="relative flex flex-col bg-[#050505] text-white overflow-hidden">
      
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-screen flex flex-col lg:flex-row items-center overflow-hidden border-b border-white/5">
        {/* Animated Background Gradients & Grain */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.05),transparent)] opacity-40 animate-pulse" />
          <motion.div 
            style={{ x: parallaxX, y: parallaxY, scale: 1.1 }}
            className="absolute inset-0 opacity-[0.03] grayscale"
          >
            <img 
              src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover" 
              alt=""
            />
          </motion.div>
        </div>

        {/* Hero Content Left */}
        <div className="flex-1 z-10 px-6 md:px-12 pt-32 lg:pt-0">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
             className="relative"
          >
             <span className="text-[10px] md:text-[12px] uppercase tracking-[0.8em] text-white/30 mb-8 block font-bold">Contemporary Art Studio</span>
             <h1 className="text-[14vw] md:text-[120px] lg:text-[140px] leading-[0.8] font-bold tracking-tighter uppercase mb-12 mix-blend-difference">
               Emre<br />Altuntop
             </h1>
             <p className="max-w-md text-base md:text-lg text-white/40 font-light leading-relaxed mb-12 border-l border-white/20 pl-8">
               Renk, sezgi ve yüzey arasında kurulan çağdaş bir anlatı. Sanatın sessiz diliyle ruhun derinliklerine immersive bir yolculuk.
             </p>
             <div className="flex flex-wrap gap-8">
               <Link to="/eserler" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold">
                 <span>Eserleri Keşfet</span>
                 <div className="w-12 h-[1px] bg-white group-hover:w-20 transition-all duration-500" />
               </Link>
               <Link to="/sergiler" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 hover:text-white transition-colors">
                 <span>Sergileri İncele</span>
               </Link>
             </div>
          </motion.div>
        </div>

        {/* Hero Artwork Right */}
        <div className="flex-1 relative h-full w-full pointer-events-none hidden lg:block">
          <motion.div 
            style={{ x: useTransform(smoothX, [-500, 500], [30, -30]), y: useTransform(smoothY, [-500, 500], [30, -30]) }}
            className="absolute inset-0 flex items-center justify-center p-12"
          >
            {[
              { img: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800", x: "10%", y: "10%", w: "55%", h: "55%", delay: 0.6, ry: -15 },
              { img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800", x: "35%", y: "30%", w: "60%", h: "60%", delay: 0.9, ry: 15 },
              { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800", x: "-5%", y: "40%", w: "50%", h: "50%", delay: 1.2, ry: -10 }
            ].map((art, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: [0, art.ry, 0] 
                }}
                transition={{ 
                  opacity: { duration: 1.5, delay: art.delay },
                  scale: { duration: 1.5, delay: art.delay, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 6 + i, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
                }}
                className="absolute overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-white/10"
                style={{ top: art.y, left: art.x, width: art.w, height: art.h, zIndex: i === 1 ? 20 : 10 }}
              >
                <img src={art.img} className="w-full h-full object-cover grayscale opacity-70" alt="" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. HERO SUB-BAR */}
      <section className="bg-black py-16 px-6 md:px-12 border-b border-white/5 flex flex-col md:flex-row items-stretch gap-12">
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[10px] uppercase tracking-widest text-white/30 mb-2 font-bold">Güncel Sergi</span>
          <h4 className="text-sm md:text-base font-medium tracking-wide italic transition-colors hover:text-white cursor-pointer group flex items-center gap-2">
            Sessizliğin Yankısı, Art House Istanbul
            <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </h4>
          <span className="text-[10px] text-white/30 mt-1 uppercase tracking-widest">Ekim 2024</span>
        </div>
        <div className="flex-1 flex items-center justify-between border-y md:border-y-0 md:border-x border-white/5 py-8 md:py-0 md:px-12">
          <div className="flex gap-4">
            {[
              "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=300",
              "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=300"
            ].map((img, i) => (
              <div key={i} className="w-12 h-16 bg-zinc-900 border border-white/5 grayscale group relative overflow-hidden">
                <img src={img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" alt="" />
              </div>
            ))}
          </div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 text-right font-bold">Yeni Koleksiyon<br />Ön İzleme</p>
        </div>
        <div className="flex-1 flex flex-col justify-center md:items-end">
          <p className="text-white/40 text-[10px] uppercase tracking-[0.5em] leading-relaxed max-w-[220px] md:text-right font-bold">
            “Sanat, yalnızca görülen değil; hissedilen bir yüzeydir.”
          </p>
        </div>
      </section>

      {/* 3. MANIFESTO SECTION */}
      <section className="py-60 px-6 md:px-12 bg-[#050505]">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-[8vw] font-display font-medium uppercase tracking-tight leading-[0.9]"
          >
            Sanat, <span className="text-white/20 italic">Yalnızca Görülen Değil;</span> 
            <br />
            Hissedilen Bir <span className="relative">
              Yüzeydir.
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute -bottom-4 left-0 h-[2px] bg-white/20"
              />
            </span>
          </motion.h2>
        </div>
      </section>

      {/* 4. FEATURED WORKS - ASYMMETRICAL GRID */}
      <section className="py-40 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-4 block font-bold">Curated Selection</span>
              <h2 className="text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none italic">
                Seçkin <span className="text-white/20 not-italic">Eserler</span>
              </h2>
            </div>
            <Link to="/eserler" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.5em] text-white/40 hover:text-white transition-all font-bold">
              <span>Tüm Çalışmalar</span>
              <MoveRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </header>

          <div className="grid md:grid-cols-12 gap-12 items-start">
            {/* Wide/Large Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-12 lg:col-span-8 group cursor-crosshair overflow-hidden border border-white/5 relative aspect-video md:aspect-[16/7]"
            >
              <img src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0 opacity-80" alt="" />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 md:p-16 flex flex-col justify-end backdrop-blur-[2px]">
                <div className="space-y-4">
                  <span className="text-[10px] uppercase tracking-widest text-white/60 block font-bold">2024 • Soyut</span>
                  <h3 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tight">Sonsuz Döngü No. IV</h3>
                  <p className="text-sm md:text-base text-white/40 max-w-md font-light leading-relaxed">Zamanın ve mekanın ötesinde, formun eriyişini temsil eden, sezgisel katmanların derinliğine odaklanan bir çalışma.</p>
                  <div className="pt-4">
                     <span className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-white pb-1">Detayları Gör</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Smaller Complementary Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-6 lg:col-span-4 group cursor-crosshair overflow-hidden border border-white/5 relative aspect-[4/5]"
            >
              <img src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 opacity-80" alt="" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-display font-medium uppercase tracking-tight mb-2">Zamanın İzi</h3>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">2023 • Modern</span>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="md:col-span-6 lg:col-span-5 group cursor-crosshair overflow-hidden border border-white/5 relative aspect-square"
            >
              <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 opacity-80" alt="" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-display font-medium uppercase tracking-tight mb-2">Sessiz Senfoni</h3>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">2024 • Sergide</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="md:col-span-12 lg:col-span-7 group cursor-crosshair overflow-hidden border border-white/5 relative aspect-video"
            >
              <img src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0 opacity-80" alt="" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-12 flex flex-col justify-end">
                <h3 className="text-3xl font-display font-medium uppercase tracking-tight mb-2">Kent Ritmi</h3>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">2022 • Koleksiyon</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. IMMERSIVE SECTION - PARALLAX BANNER */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden border-y border-white/5">
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0.5, 0.9], [0, 200]) }}
          className="absolute inset-0 grayscale brightness-[0.3]"
        >
          <img src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover scale-125" alt="" />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-b from-black via-black/20 to-black z-10" />
        <div className="relative z-20 text-center px-6 max-w-5xl">
           <motion.span 
             initial={{ opacity: 0, letterSpacing: "1em" }}
             whileInView={{ opacity: 1, letterSpacing: "0.8em" }}
             transition={{ duration: 1.5 }}
             className="text-[10px] uppercase tracking-[0.8em] text-white/60 mb-10 block font-bold"
           >
             The Vision
           </motion.span>
           <h2 className="text-4xl md:text-8xl lg:text-[8vw] font-display font-medium uppercase tracking-tighter leading-none mb-12">
             Karanlığın İçindeki <br /> <span className="italic text-white/30">Gizli Işık</span>
           </h2>
           <p className="text-white/40 text-base md:text-xl font-light italic leading-relaxed max-w-2xl mx-auto">
             “Her eserin arkasında, henüz anlatılmamış bir sessizlik ve keşfedilmeyi bekleyen bir doku katmanı yatar.”
           </p>
        </div>
      </section>

      {/* 6. EXHIBITION TIMELINE */}
      <section className="py-40 px-6 md:px-12 bg-black">
        <div className="max-w-4xl mx-auto">
          <header className="mb-32">
             <span className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-6 block font-bold">Chronology</span>
             <h2 className="text-5xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none italic">Sergiler</h2>
          </header>
          
          {[
            { year: "2025", title: "Yeni Ufuklar (Coming Soon)", location: "Tate Modern Art Space, London", slug: "modern-fragments" },
            { year: "2024", title: "Sessizliğin Yankısı", location: "Art House, Istanbul", slug: "sessizligin-yankisi" },
            { year: "2023", title: "Berlin Art Week", location: "Galerie Neue, Berlin", slug: "berlin-art-week" }
          ].map((ex, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group border-t border-white/10 py-16 flex flex-col md:flex-row gap-8 items-start md:items-center hover:bg-white/[0.02] px-8 transition-all duration-500"
            >
              <div className="text-5xl md:text-8xl font-display font-bold opacity-10 group-hover:opacity-100 group-hover:text-white/20 transition-all italic md:w-56 shrink-0 underline decoration-white/10 decoration-1 underline-offset-8">
                {ex.year}
              </div>
              <div className="flex-1">
                 <h3 className="text-3xl md:text-5xl font-display font-medium uppercase tracking-tight mb-2 group-hover:translate-x-4 transition-transform duration-500">{ex.title}</h3>
                 <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-bold">{ex.location}</p>
              </div>
              <Link to={`/sergiler/${ex.slug}`} className="border border-white/20 px-8 py-4 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-white hover:text-black transition-all shrink-0">
                Keşfet
              </Link>
            </motion.div>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </section>

      {/* 7. STUDIO PREVIEW */}
      <section className="py-40 px-6 md:px-12 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-6 block font-bold">The Creative Space</span>
              <h2 className="text-5xl md:text-8xl lg:text-[7vw] font-display font-medium uppercase tracking-tighter leading-[0.8] italic">
                Zihnin <br /> <span className="text-white/20 not-italic">Atölyesi</span>
              </h2>
            </div>
            <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed border-l border-white/10 pl-8 max-w-lg">
              Üretim süreci, bir çatışma ve barışma anıdır. Atölye, boyanın fiziksel kütlesi ile düşüncenin uçuculuğu arasındaki o ince dengeyi kurduğum kutsal bir alandır.
            </p>
            <Link to="/atolye" className="group flex items-center gap-6 text-[10px] uppercase tracking-[0.5em] font-bold">
              <span className="border-b border-white pb-1">Atölye Sürecini Keşfet</span>
              <MoveRight size={18} className="group-hover:translate-x-4 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative aspect-[3/4] md:aspect-square lg:aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000 border border-white/5 overflow-hidden group shadow-2xl"
          >
            <img src="https://images.unsplash.com/photo-1579783901586-d88db74b4ee5?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Atölye" />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-60" />
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
               <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-white/50 block">Mekan</span>
                  <span className="text-xs font-bold uppercase tracking-widest block">Kadıköy Studio, Istanbul</span>
               </div>
               <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-all">
                  <ExternalLink size={16} />
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Aesthetic Spacer */}
      <section className="py-20 flex flex-col items-center gap-12 border-t border-white/5">
         <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="text-[12px] uppercase tracking-[1.5em] text-white/10 font-bold"
         >
           EMRE ALTUNTOP STUDIO
         </motion.div>
      </section>

    </div>
  );
}
