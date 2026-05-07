import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

interface Work {
  id: number;
  title: string;
  category: string;
  img: string;
  year: string;
  tech: string;
  size: string;
  desc: string;
  badge?: string;
  gridSize: "small" | "large" | "tall" | "wide";
}

const worksData: Work[] = [
  { 
    id: 1, 
    title: "Sonsuz Döngü No. IV", 
    category: "Soyut", 
    img: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1200", 
    year: "2024",
    tech: "Tuval Üzerine Yağlı Boya",
    size: "120 x 150 cm",
    desc: "Zamanın ve mekanın ötesinde, formun eriyişini temsil eden bir çalışma.",
    badge: "Yeni Seri",
    gridSize: "large"
  },
  { 
    id: 2, 
    title: "Zamanın İzi", 
    category: "Modern", 
    img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800", 
    year: "2023",
    tech: "Akrilik ve Karma Teknik",
    size: "100 x 100 cm",
    desc: "Geçmişin silik anıları ile geleceğin belirsizliği arasındaki ince çizgi.",
    badge: "Koleksiyon",
    gridSize: "small"
  },
  { 
    id: 3, 
    title: "Gece Yarısı Senfonisi", 
    category: "Soyut", 
    img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1000", 
    year: "2024",
    tech: "Yağlı Boya ve Pigment",
    size: "140 x 180 cm",
    desc: "Karanlığın içindeki gizli ritimleri ortaya çıkaran monokrom bir anlatım.",
    gridSize: "tall"
  },
  { 
    id: 4, 
    title: "Figüratif Yansıma", 
    category: "Figüratif", 
    img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1000", 
    year: "2024",
    tech: "Kömür ve Yağlı Boya",
    size: "80 x 120 cm",
    desc: "İnsan bedeninin duygusal kırılganlığı üzerine bir inceleme.",
    badge: "Sergide",
    gridSize: "wide"
  },
  { 
    id: 5, 
    title: "Deneysel Katmanlar", 
    category: "Deneysel", 
    img: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=800", 
    year: "2023",
    tech: "Dijital Baskı ve Müdahale",
    size: "90 x 90 cm",
    desc: "Geleneksel medyanın dijital estetikle çarpışması.",
    gridSize: "small"
  },
  { 
    id: 6, 
    title: "Kent Ritmi", 
    category: "Modern", 
    img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=1000", 
    year: "2022",
    tech: "Karma Teknik",
    size: "160 x 100 cm",
    desc: "Modern şehir yaşamının hızı ve kaosu üzerine soyut bir yorum.",
    gridSize: "large"
  },
];

const categories = ["Tümü", "Soyut", "Figüratif", "Modern", "Deneysel"];

const getGridClasses = (size: string) => {
  switch (size) {
    case "large": return "md:col-span-2 md:row-span-2 aspect-square";
    case "tall": return "md:row-span-2 aspect-[3/5]";
    case "wide": return "md:col-span-2 aspect-[16/9]";
    default: return "aspect-square";
  }
};

export default function Works() {
  const [activeFilter, setActiveFilter] = useState("Tümü");

  const filteredWorks = worksData.filter(
    (w) => activeFilter === "Tümü" || w.category === activeFilter
  );

  return (
    <div className="pt-40 pb-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        {/* Header Unit */}
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-4 block font-bold"
            >
              Koleksiyon • Portfolio
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none"
            >
              Seçili <span className="text-white/20 italic">Eserler</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/40 text-lg font-light mt-8 border-l border-white/10 pl-8 max-w-md"
            >
              Renk, yüzey ve sezgisel anlatım üzerine çağdaş çalışmalar.
            </motion.p>
          </div>

          {/* Filter Bar */}
          <nav className="flex gap-8 border-b border-white/5 pb-4 w-full md:w-auto overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "text-[10px] uppercase tracking-[0.3em] font-bold transition-all relative py-2 whitespace-nowrap",
                  activeFilter === cat ? "text-white" : "text-white/30 hover:text-white/60"
                )}
              >
                {cat}
                {activeFilter === cat && (
                  <motion.div 
                    layoutId="filter-line"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>
        </header>

        {/* Asymmetrical Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, i) => (
              <motion.div
                key={work.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative cursor-crosshair overflow-hidden bg-zinc-900 border border-white/5",
                  getGridClasses(work.gridSize)
                )}
              >
                <WorkCard work={work} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        <div className="mt-32 flex justify-center">
          <button className="group flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 hover:text-white transition-colors">
            <span>Daha Fazla Eser</span>
            <div className="w-[1px] h-12 bg-linear-to-b from-white/40 to-transparent group-hover:h-20 transition-all duration-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

function WorkCard({ work }: { work: Work }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {work.badge && (
        <div className="absolute top-6 left-6 z-20 px-3 py-1 bg-white text-black text-[9px] uppercase tracking-widest font-bold">
          {work.badge}
        </div>
      )}

      {/* Main Image */}
      <motion.img 
        src={work.img} 
        alt={work.title} 
        animate={{ 
          scale: isHovered ? 1.1 : 1,
          filter: isHovered ? "blur(4px) grayscale(60%)" : "blur(0px) grayscale(0%)" 
        }}
        transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
        className="w-full h-full object-cover"
      />

      {/* Overlay Context */}
      <div className={cn(
        "absolute inset-0 bg-black/60 transition-opacity duration-700 flex flex-col justify-end p-8 md:p-12",
        isHovered ? "opacity-100" : "opacity-0"
      )}>
        <motion.div
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-2xl md:text-4xl font-display font-medium uppercase tracking-tight leading-none text-white">
              {work.title}
            </h3>
            <span className="text-xs font-medium opacity-60 italic">{work.year}</span>
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-widest font-bold text-white/60">
            <span>{work.tech}</span>
            <span className="opacity-20">|</span>
            <span>{work.size}</span>
          </div>

          <p className="text-sm font-light text-white/50 border-l border-white/20 pl-4 max-w-sm">
            {work.desc}
          </p>

          <div className="pt-4">
            <button className="text-[10px] uppercase tracking-[0.3em] border-b border-white pb-1 hover:opacity-60 transition-opacity">
              Detaylı İncele →
            </button>
          </div>
        </motion.div>
      </div>

      {/* Static Info (Visible when not hovered) */}
      <div className={cn(
        "absolute bottom-0 left-0 w-full p-6 transition-opacity duration-500 flex justify-between items-end",
        isHovered ? "opacity-0" : "opacity-100"
      )}>
        <div className="bg-black/40 backdrop-blur-sm p-4 border border-white/5">
          <h4 className="text-xs uppercase tracking-widest font-bold">{work.title}</h4>
          <p className="text-[9px] uppercase tracking-[0.2em] opacity-40 mt-1">{work.category}</p>
        </div>
      </div>
    </div>
  );
}

