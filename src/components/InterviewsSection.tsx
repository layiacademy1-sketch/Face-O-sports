import { useState } from "react";
import { Play, Search, Film, Calendar, Clock, Sparkles } from "lucide-react";
import { INTERVIEWS_DATA } from "../data";
import { Interview } from "../types";

interface InterviewsSectionProps {
  onPlayVideo: (youtubeId: string, title: string) => void;
}

export default function InterviewsSection({ onPlayVideo }: InterviewsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInterviews = INTERVIEWS_DATA.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.interviewee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.interviewee.club && item.interviewee.club.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <section id="interviews" className="py-12 md:py-24 bg-slate-50 text-slate-900 relative">
      <div className="absolute top-0 left-0 right-0 h-20 md:h-40 bg-gradient-to-b from-white to-slate-50" />
      
      {/* Decorative subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038A805_1px,transparent_1px),linear-gradient(to_bottom,#0038A805_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0038A8]/10 border border-[#0038A8]/20 text-[#0038A8] text-xs font-mono font-bold uppercase tracking-wider">
              <Film size={12} />
              EXCLUSIF & INÉDIT
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-slate-900">
              Voir nos derniers <span className="text-[#0038A8]">reportages</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl">
              Entrez dans la confidence des clubs, écoutez l'engagement des bénévoles et laissez-vous inspirer par la passion qui anime notre territoire.
            </p>
          </div>

          {/* Interactive Search Tool */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Rechercher un club, un reportage..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-900 placeholder-slate-400 pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] transition-all text-sm shadow-sm"
            />
            <Search className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
          </div>
        </div>

        {/* Dynamic Interviews Cards Grid */}
        {filteredInterviews.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {filteredInterviews.map((interview) => (
              <div
                key={interview.id}
                className="group flex flex-col bg-white border border-slate-200/60 rounded-2xl overflow-hidden hover:border-[#0038A8]/45 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Thumbnail Header Area */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 flex items-center justify-center">
                  <img
                    src={interview.thumbnailUrl}
                    alt={interview.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105 opacity-90"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 z-20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-sm text-white rounded">
                    {interview.category}
                  </span>

                  {/* Play video hovering scale circle */}
                  <div className="absolute inset-0 bg-transparent group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                    <button
                      onClick={() => onPlayVideo(interview.youtubeId, interview.title)}
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-[#0038A8] hover:bg-black text-white shadow-lg transform group-hover:scale-110 transition-all cursor-pointer"
                      aria-label="Regarder l'interview"
                    >
                      <Play className="fill-white ml-0.5" size={16} />
                    </button>
                  </div>

                  {/* Duration marker */}
                  <div className="absolute bottom-3 right-3 z-20 px-2 py-0.5 text-[10px] font-mono font-bold bg-black/85 text-white rounded flex items-center gap-1">
                    <Clock size={10} className="text-gray-300" />
                    {interview.duration}
                  </div>
                </div>

                {/* Sub-components & Description fields */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    {/* Athlete Name Tag */}
                    <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-500">
                      <span className="font-bold text-[#0038A8]">{interview.interviewee.name}</span>
                      <span>•</span>
                      <span className="truncate">{interview.interviewee.role}</span>
                      {interview.interviewee.club && (
                        <>
                          <span>•</span>
                          <span className="text-slate-800 font-medium truncate">{interview.interviewee.club}</span>
                        </>
                      )}
                    </div>

                    {/* Interview Title */}
                    <h3 className="font-bold text-slate-900 line-clamp-2 text-sm group-hover:text-[#0038A8] transition-colors tracking-tight leading-tight">
                      {interview.title}
                    </h3>
                  </div>

                  {/* Launch trigger button */}
                  <div className="pt-2">
                    <button
                      onClick={() => onPlayVideo(interview.youtubeId, interview.title)}
                      className="w-full py-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#0038A8] group-hover:bg-[#0038A8] hover:bg-[#0038A8] text-slate-700 hover:text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles size={12} className="text-[#0038A8] group-hover:text-white" />
                      Regarder le reportage
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 rounded-2xl bg-white border border-slate-200">
            <p className="text-slate-500 font-medium">Aucun reportage ne correspond à vos critères de recherche.</p>
            <button
              onClick={() => {
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#0038A8] text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition-all cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
