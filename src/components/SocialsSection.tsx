import { Instagram, Smartphone, Sparkles, Send } from "lucide-react";

export default function SocialsSection() {
  return (
    <section id="reseaux" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden border-t border-b border-slate-100/50">
      
      {/* Editorial clean alignment */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <span className="text-[#0038A8] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0038A8] animate-pulse" />
            COMMUNAUTÉ ACTIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight uppercase leading-none">
            Suivez <span className="text-[#0038A8]">FACE O’ SPORTS</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Ne manquez aucune publication ! Rejoignez notre communauté sur les réseaux sociaux pour découvrir les coulisses des tournages, les scoops et voter pour les prochaines interviews.
          </p>
        </div>

        {/* Double Card Widget Layout */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* INSTAGRAM CONTAINER CARD */}
          <div className="relative group bg-white rounded-3xl border border-slate-200/85 p-6 md:p-8 hover:border-[#0038A8]/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Instagram Banner */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-sm">
                    <Instagram size={22} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">Instagram</h3>
                    <p className="text-xs text-pink-600 font-mono font-semibold">@faceosports</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-[10px] font-mono font-bold tracking-widest">
                  LIVE FEED
                </span>
              </div>

              {/* Feed Description */}
              <p className="text-slate-600 text-sm leading-relaxed">
                Les résumés vidéos de nos interviews, de la photographie de matchs havrais, des reels rythmés et des moments complices de l'équipe FACE O’ SPORTS.
              </p>

              {/* Visual simulated Stories items */}
              <div className="flex gap-4 overflow-x-auto py-1 scrollbar-none">
                {["Léger", "HAC", "Interview", "Sport"].map((st, i) => (
                  <div key={i} className="flex flex-col items-center space-y-1.5 shrink-0">
                    <div className="w-12 h-12 rounded-full p-[2.5px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center p-0.5">
                        <div className="w-full h-full rounded-full bg-slate-50 overflow-hidden text-[9px] font-bold flex items-center justify-center text-slate-650">
                          {st}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">#{st}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link Anchor */}
            <div>
              <a
                href="https://www.instagram.com/faceosports"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-550 hover:to-purple-550 text-white text-center font-bold text-xs uppercase tracking-wider shadow flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 transition-all"
              >
                <Instagram size={14} />
                Rejoindre sur @faceosports
              </a>
            </div>
          </div>

          {/* SNAPCHAT CONTAINER CARD */}
          <div className="relative group bg-white rounded-3xl border border-slate-200/85 p-6 md:p-8 hover:border-[#0038A8]/45 hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Snapchat Banner */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-yellow-300 text-black flex items-center justify-center shadow-sm">
                    {/* SVG Phantom representation manually to be clean */}
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                      <path d="M12 2A4 4 0 0 0 8 6c0 1.66 1 3 2.5 4-1.5 1-2.5 2.5-2.5 4.5l-2 1.5v1h16v-1l-2-1.5c0-2-1-3.5-2.5-4.5 1.5-1 2.5-2.34 2.5-4a4 4 0 0 0-4-4zm-4 4a4 .1 1 0 0 1 .5.5 1 1 0 0 1-1 0zm8 .5" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">Snapchat</h3>
                    <p className="text-xs text-yellow-600 font-mono font-semibold">faceosports</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-[10px] font-mono font-bold tracking-widest">
                  COULISSES
                </span>
              </div>

              {/* Snapchat Description */}
              <p className="text-slate-600 text-sm leading-relaxed">
                Suivez nos stories en temps réel ! Découvrez l'ambiance des coulisses de tournage, les préparatifs, les micro-trottoirs et les rendez-vous en direct devant les stades.
              </p>

              {/* Snapchat features checklist */}
              <div className="flex flex-col gap-2 font-mono text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Smartphone size={14} className="text-yellow-600" />
                  <span>Stories quotidiennes exclusives</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-yellow-600 animate-pulse" />
                  <span>Invitations aux tournages en public</span>
                </div>
              </div>
            </div>

            {/* Link Anchor */}
            <div>
              <a
                href="https://www.snapchat.com/add/faceosports"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-2xl bg-yellow-400 hover:bg-yellow-350 text-slate-900 text-center font-bold text-xs uppercase tracking-wider shadow flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 transition-all"
              >
                <Send size={14} />
                Ajouter sur snap : faceosports
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
