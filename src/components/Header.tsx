import { useState, useEffect } from "react";
import { Menu, X, Play } from "lucide-react";

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Accueil", id: "accueil" },
    { label: "Interviews", id: "interviews" },
    { label: "À propos", id: "apropos" },
    { label: "Réseaux", id: "reseaux" },
    { label: "Contact", id: "contact" }
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-sm py-3 border-b border-slate-200/60 backdrop-blur-md"
            : "bg-white py-4 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo Brandmark */}
          <button
            onClick={() => handleNavClick("accueil")}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            aria-label="FACE O' SPORTS Accueil"
          >
            <img
              src="https://image.noelshack.com/fichiers/2026/23/6/1780743815-chatgpt-image-30-mai-2026-15-03-02.jpg"
              alt="FACE O' SPORTS"
              className="h-12 md:h-16 lg:h-[72px] w-auto object-contain transition-transform group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
            <div className="hidden sm:block h-5 w-[1px] bg-slate-200" />
            <span className="hidden sm:block text-[10px] font-mono tracking-widest text-slate-400 uppercase font-semibold">
              MÉDIA SPORTIF REGIONAL
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`relative text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer py-1.5 focus:outline-none ${
                      activeSection === item.id
                        ? "text-[#0038A8]"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0038A8] rounded-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Featured CTA Button */}
            <button
              onClick={() => handleNavClick("interviews")}
              className="ml-2 px-5 py-2.5 rounded-full bg-[#0038A8] hover:bg-black text-white text-[11px] font-bold uppercase tracking-widest shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-0.5"
            >
              Voir les interviews
            </button>
          </nav>

          {/* Hamburger Mobile Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
            aria-label="Ouvrir le menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transform transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Vertical menu slider */}
        <div
          className={`absolute top-0 right-0 h-full w-[280px] sm:w-[325px] bg-white border-l border-slate-100 p-6 shadow-2xl transition-transform duration-300 flex flex-col justify-between ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <img
                src="https://image.noelshack.com/fichiers/2026/23/6/1780743815-chatgpt-image-30-mai-2026-15-03-02.jpg"
                 alt="FACE O' SPORTS"
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
                aria-label="Fermer le menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links loop */}
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-between cursor-pointer ${
                      activeSection === item.id
                        ? "bg-[#0038A8] text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    {activeSection === item.id && <span className="text-xs">●</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {/* Quick button and branding in drawer */}
            <button
              onClick={() => handleNavClick("interviews")}
              className="w-full py-3.5 mb-4 text-center rounded-xl bg-[#0038A8] hover:bg-black text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              Voir les interviews
            </button>
            <p className="text-center text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">
              Là où la passion s'exprime
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
