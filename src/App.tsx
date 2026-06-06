/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import AboutSection from "./components/AboutSection";
import InterviewsSection from "./components/InterviewsSection";
import SocialsSection from "./components/SocialsSection";
import ContactSection from "./components/ContactSection";
import VideoModal from "./components/VideoModal";

export default function App() {
  const [activeSection, setActiveSection] = useState("accueil");
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [selectedVideoTitle, setSelectedVideoTitle] = useState("");
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Smooth scroll handler which supports fixed header offsets
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  // Track dynamic active section during normal user scrolling
  useEffect(() => {
    const sectionIds = ["accueil", "interviews", "apropos", "reseaux", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // Detects when the element is centered
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handlePlayVideo = (youtubeId: string, title: string) => {
    setSelectedVideoId(youtubeId);
    setSelectedVideoTitle(title);
    setIsVideoOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] text-white flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
      
      {/* Scroll indicator bar at the top level */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 to-blue-400 z-50 pointer-events-none" />

      {/* Main Orchestration Header */}
      <Header 
        onScrollToSection={handleScrollToSection} 
        activeSection={activeSection} 
      />

      <main className="flex-1">
        {/* Hero Segment (Carousel) */}
        <HeroCarousel onDiscoverClick={() => handleScrollToSection("interviews")} />

        {/* Presentation Segment (About) */}
        <AboutSection />

        {/* Video Interviews Grid (With direct playback support) */}
        <InterviewsSection onPlayVideo={handlePlayVideo} />

        {/* Social Platforms Widgets (Instagram & Snapchat) */}
        <SocialsSection />

        {/* Inbound Contact Forms (Athlete / Club Inquiry) */}
        <ContactSection />
      </main>

      {/* Dedicated light box player */}
      <VideoModal
        youtubeId={selectedVideoId}
        isOpen={isVideoOpen}
        title={selectedVideoTitle}
        onClose={() => {
          setIsVideoOpen(false);
          setSelectedVideoId(null);
        }}
      />
    </div>
  );
}

