import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs uppercase tracking-[0.5em] text-white/40 mb-4 block"
          >
            Birlikte Yaratalım
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter"
          >
            İletişim
          </motion.h1>
        </header>

        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <div className="space-y-12 mb-16">
              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/10 rounded-full">
                  <Mail size={20} className="text-white/40" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-2">E-posta</h4>
                  <p className="text-xl">art@emrealtuntop.com</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/10 rounded-full">
                  <Phone size={20} className="text-white/40" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Telefon</h4>
                  <p className="text-xl">+90 (532) 123 45 67</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="p-4 border border-white/10 rounded-full">
                  <MapPin size={20} className="text-white/40" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Atölye</h4>
                  <p className="text-xl">Moda Cad. No:12/4 <br /> Kadıköy, İstanbul</p>
                </div>
              </div>
            </div>

            <div className="p-10 bg-neutral-900/40 border border-white/5">
              <p className="text-sm text-white/60 leading-relaxed italic">
                "Her eser bir diyalog başlangıcıdır. Sorularınız, koleksiyon talepleriniz veya iş birliği fikirleriniz için bana buradaki kanallardan ulaşabilirsiniz."
              </p>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold ml-1">İsim Soyisim</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold ml-1">E-posta Adresi</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold ml-1">Konu</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors"
                placeholder="Eser hakkında bilgi, Koleksiyon..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold ml-1">Mesajınız</label>
              <textarea 
                rows={4}
                className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors resize-none"
                placeholder="Mesajınızı buraya yazabilirsiniz..."
              />
            </div>

            <button className="w-full py-5 bg-white text-black uppercase tracking-[0.3em] font-bold text-xs hover:bg-neutral-200 transition-colors flex justify-center items-center gap-3">
              Gönder <Send size={14} />
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
