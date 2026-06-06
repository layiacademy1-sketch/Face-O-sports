import { X } from "lucide-react";

interface VideoModalProps {
  youtubeId: string | null;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export default function VideoModal({ youtubeId, isOpen, onClose, title }: VideoModalProps) {
  if (!isOpen || !youtubeId) return null;

  const isInstagram = youtubeId.includes("instagram.com") || youtubeId.startsWith("http");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
        aria-hidden="true"
      />
      <div className={`relative w-full ${isInstagram ? 'max-w-xs md:max-w-sm' : 'max-w-4xl'} bg-[#090D1A] border border-royal-700/30 rounded-2xl shadow-2xl overflow-hidden scale-100 transition-transform duration-300`}>
        
        {/* Header bar */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-black via-[#0B1229] to-black border-b border-gray-800">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0038A8] animate-pulse" />
            <h3 className="text-white font-bold tracking-tight text-sm md:text-base line-clamp-1">
              {title || "FACE O' SPORTS"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
            aria-label="Fermer la vidéo"
          >
            <X size={20} />
          </button>
        </div>

        {/* Video core aspect ratio */}
        <div className={`relative ${isInstagram ? 'aspect-[9/16]' : 'aspect-video'} w-full bg-black`}>
          {isInstagram ? (
            <iframe
              src={youtubeId.includes("/embed") ? youtubeId : `${youtubeId.endsWith('/') ? youtubeId : youtubeId + '/'}embed`}
              title={title || "Instagram reel player"}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              scrolling="no"
              allow="encrypted-media"
            />
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title || "YouTube video player"}
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>

        {/* Branding footer inside modal */}
        <div className="p-3 bg-black flex justify-between items-center text-[11px] text-gray-400 font-mono">
          <span>LA OÙ LA PASSION S'EXPRIME</span>
          <span className="text-blue-500">FACE O' SPORTS</span>
        </div>
      </div>
    </div>
  );
}
