import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/src/lib/utils";

const manifestoNotes = [
  {
    title: "Sessizliğin Gücü",
    text: "Atölyedeki en güçlü malzeme boya değil, sessizliktir. Dış dünyadan arınmış bir zihin, tuvalin gerçek dilini konuşmaya başlar."
  },
  {
    title: "Katmanların Hafızası",
    text: "Her renk katmanı bir anıyı, her fırça darbesi bir duyguyu perdeler. Resim bittiğinde, altında yatan binlerce kararın toplamıdır."
  },
  {
    title: "Hata ve Tesadüf",
    text: "Tuval üzerinde planlanmış hiçbir şey, tesadüfen akan bir boya kadar dürüst olamaz. Hataları kovalayan bir estetik arayışı."
  }
];

const productionSteps = [
  { id: "01", title: "Eskiz", desc: "Zihindeki ilk görüntünün, kağıt üzerindeki çiğ ve dürüst hali." },
  { id: "02", title: "Renk Katmanları", desc: "Yüzeyi derinleştiren, birbirini besleyen ve bazen yok eden tonlar." },
  { id: "03", title: "Yüzey Denemeleri", desc: "Dokunun, ışığı nasıl kıracağını belirleyen fiziksel müdahaleler." },
  { id: "04", title: "Son Dokunuşlar", desc: "Kompozisyonu mühürleyen, dengeyi kuran o son sezgisel iz." }
];

export default function Workshop() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1.3]);

  return (
    <div ref={containerRef} className="bg-[#050505] text-white overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden border-b border-white/5">
        {/* Background Layers */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-[#050505] z-10" />
          <motion.img 
            src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=2000" 
            style={{ scale: bgScale }}
            className="w-full h-full object-cover opacity-30 pointer-events-none"
            alt="Abstract Texture"
          />
        </div>

        {/* Large Decorative Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex items-center justify-center z-0 select-none pointer-events-none"
        >
          <span className="text-[30vw] font-display font-bold uppercase tracking-[-0.05em] leading-none">STUDIO</span>
        </motion.div>

        {/* Floating Side Artworks */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.4, x: 0 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -left-20 top-1/4 w-1/3 aspect-[3/4] z-0 hidden lg:block grayscale"
        >
          <img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-20" alt="Side Art" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.4, x: 0 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="absolute -right-20 bottom-1/4 w-1/4 aspect-square z-0 hidden lg:block grayscale"
        >
          <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-20" alt="Side Art" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ y: heroY, opacity: heroOpacity }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.8em] text-white/40 mb-6 block font-bold">Sanatçının Dünyası</span>
            <h1 className="text-[15vw] md:text-[12vw] font-display font-bold uppercase tracking-tighter leading-none mb-12 relative">
              Atölye
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute -bottom-4 left-0 h-[1px] bg-white/10"
              />
            </h1>
            <p className="text-white/40 text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed italic mb-12">
              “Sanatçının üretim alanı; renklerin, yüzeylerin ve sezgisel izlerin buluştuğu sessiz bir dünya.”
            </p>
            
            <button 
              onClick={() => {
                const gallery = document.getElementById('studio-gallery');
                gallery?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative px-10 py-4 text-[10px] uppercase tracking-[0.4em] font-bold overflow-hidden"
            >
              <div className="absolute inset-0 border border-white/20 transition-colors group-hover:bg-white group-hover:text-black" />
              <span className="relative z-10">Süreci Keşfet</span>
            </button>
          </motion.div>

          {/* Quick Info Cards at Hero Bottom */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-4xl mx-auto">
            {[
              { label: "Üretim", title: "Süreci" },
              { label: "Malzeme", title: "& Teknik" },
              { label: "Atölyeden", title: "Notlar" }
            ].map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.8 }}
                className="p-6 border border-white/5 bg-white/[0.02] backdrop-blur-sm text-left flex flex-col justify-between h-32 group hover:bg-white/[0.05] transition-colors"
                style={{ y: useTransform(scrollYProgress, [0, 0.2], [0, -50]) }}
              >
                <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold">{card.label}</span>
                <span className="text-sm font-display uppercase tracking-widest font-bold group-hover:translate-x-2 transition-transform duration-500">{card.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 space-y-48" id="studio-gallery">
        
        {/* Asymmetrical Gallery Section */}
        <section className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-7 space-y-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.setProperty("--x", `${x * 20}px`);
                e.currentTarget.style.setProperty("--y", `${y * 20}px`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty("--x", "0px");
                e.currentTarget.style.setProperty("--y", "0px");
              }}
              className="group relative aspect-video md:aspect-square overflow-hidden bg-zinc-900 border border-white/5"
            >
              <motion.img 
                src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={{ 
                  x: "var(--x, 0px)",
                  y: "var(--y, 0px)"
                }}
                alt="Main Studio"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-[10px] uppercase tracking-widest font-bold border border-white px-6 py-3">Ana İstasyon</span>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight leading-none italic">
                Sessizliğin <span className="text-white/20">Ritmi</span>
              </h2>
              <p className="text-white/50 font-light text-lg leading-relaxed">
                Kadıköy'ün kalbinde yer alan atölye, sanatçının sadece çalışma alanı değil, aynı zamanda dış dünyadan izole olduğu bir sığınaktır. Gün ışığının her saati, tuvallerin üzerinde farklı bir hikaye anlatır.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-square bg-zinc-900 overflow-hidden group border border-white/5"
              >
                <img 
                  src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                  alt="Detail"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-square bg-zinc-900 overflow-hidden group border border-white/5"
              >
                <img 
                  src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  alt="Process" 
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Manufacturing Process */}
        <section className="py-24 border-y border-white/5">
          <div className="grid md:grid-cols-4 gap-12">
            {productionSteps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-6"
              >
                <span className="text-[40px] font-display font-bold text-white/10 italic leading-none">{step.id}</span>
                <h3 className="text-xl uppercase tracking-widest font-bold">{step.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Manifesto Notes */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4 block font-bold">Düşünceler</span>
              <h2 className="text-5xl md:text-7xl font-display font-medium uppercase tracking-tighter">Atölyeden Notlar</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {manifestoNotes.map((note, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-12 bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors group cursor-default"
              >
                <div className="w-8 h-[1px] bg-white/20 mb-8 group-hover:w-16 transition-all duration-500" />
                <h3 className="text-2xl font-display font-medium uppercase tracking-tight mb-6">{note.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed font-light italic">
                  “{note.text}”
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Material & Tech */}
        <section className="bg-white text-black p-12 md:p-32 flex flex-col md:flex-row justify-between gap-12 md:gap-24">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none mb-12">Malzeme ve Teknik</h2>
            <p className="text-black/60 text-lg md:text-2xl font-light leading-relaxed">
              Resimlerimde kullandığım malzemeler, yüzeyle olan fiziksel diyaloğumun bir parçasıdır. Her bir medium, tuvalin dokusuyla farklı bir reaksiyon gösterir.
            </p>
          </div>
          <ul className="flex flex-col justify-end gap-6 text-xl md:text-3xl font-display uppercase tracking-tight font-medium">
            <li className="flex items-center gap-4 group">
              <div className="w-2 h-2 bg-black rounded-full scale-0 group-hover:scale-100 transition-transform" />
              <span>Akrilik</span>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="w-2 h-2 bg-black rounded-full scale-0 group-hover:scale-100 transition-transform" />
              <span>Karışık Teknik</span>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="w-2 h-2 bg-black rounded-full scale-0 group-hover:scale-100 transition-transform" />
              <span>Tuval Üzerine Boya</span>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="w-2 h-2 bg-black rounded-full scale-0 group-hover:scale-100 transition-transform" />
              <span>Doku Çalışmaları</span>
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
}

