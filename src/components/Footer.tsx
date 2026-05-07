export default function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 border-t border-white/5 bg-[#050505] text-white/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-6">
          <h3 className="text-white text-xl font-display font-medium uppercase tracking-[0.3em]">Emre Altuntop</h3>
          <p className="text-[10px] uppercase tracking-[0.4em] max-w-xs leading-loose">
            Çağdaş Sanatçı / Ressam. Renk, sezgi ve duygunun tuval üzerindeki çağdaş yorumu.
          </p>
        </div>
        
        <div className="flex flex-col md:items-end gap-10">
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.4em] hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.4em] hover:text-white transition-colors">Behance</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.4em] hover:text-white transition-colors">Twitter</a>
          </div>
          <div className="text-[9px] uppercase tracking-[0.5em] font-medium">
            © 2026 EMRE ALTUNTOP STUDIO • TÜM HAKLARI SAKLIDIR
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-center text-[180px] font-bold text-white/[0.01] select-none uppercase tracking-tighter leading-none overflow-hidden whitespace-nowrap">
        EMRE ALTUNTOP
      </div>
    </footer>
  );
}
