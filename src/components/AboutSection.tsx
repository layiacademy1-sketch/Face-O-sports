
export default function AboutSection() {
  return (
    <section id="apropos" className="relative py-12 md:py-20 bg-white text-gray-900 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Showcase Stack */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-blue-50">
              <img
                src="https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-07-07.jpg"
                alt="FACE O' SPORTS"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover max-h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Description Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-[#0038A8] font-bold text-xs uppercase tracking-widest font-mono">
              <span className="h-1.5 w-6 rounded bg-[#0038A8]" />
              NOTRE ENGAGEMENT MÉDIA
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0D0F14] tracking-tight leading-none">
              Un média sportif havrais
            </h2>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal">
              <strong className="text-[#0038A8] font-semibold font-sans">FACE O’ SPORTS</strong> est né de la conviction que chaque sportif local, 
              qu'il soit une gloire historique, un jeune espoir montant, ou un bénévole dévoué de club, possède une histoire inspirante qui 
              mérite d'être racontée. 
            </p>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Nous mettons en lumière les sportifs, anciens sportifs, talents du moment et passionnés de sport du Havre et de ses alentours. Notre objectif est de raconter les parcours, partager les expériences et valoriser celles et ceux qui font vibrer quotidiennement le sport local.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
