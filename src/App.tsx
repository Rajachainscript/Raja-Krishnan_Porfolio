import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050514] text-[#F1F5F9] selection:bg-[#8B5CF6] selection:text-white flex flex-col font-sans relative">
      <Header onNavigateSection={handleNavigateSection} />

      <main className="w-full flex flex-col">
        <Hero onNavigateSection={handleNavigateSection} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onOpenContact={() => handleNavigateSection('contact')} />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-indigo-400/12 bg-[#040410] py-10 px-6 sm:px-10">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <span className="font-display text-sm font-bold text-gradient-brand">
              Raja Krishnan
            </span>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">·</span>
            <span className="text-xs text-slate-400">
              AI/ML Engineer · Bangalore, India
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            <button onClick={() => handleNavigateSection('skills')} className="hover:text-white transition-colors cursor-pointer">
              Skills
            </button>
            <button onClick={() => handleNavigateSection('experience')} className="hover:text-white transition-colors cursor-pointer">
              Experience
            </button>
            <button onClick={() => handleNavigateSection('projects')} className="hover:text-white transition-colors cursor-pointer">
              Projects
            </button>
            <button onClick={() => handleNavigateSection('education')} className="hover:text-white transition-colors cursor-pointer">
              Education
            </button>
            <button onClick={() => handleNavigateSection('contact')} className="hover:text-white transition-colors cursor-pointer">
              Contact
            </button>
            <span className="text-slate-700" aria-hidden="true">|</span>
            <a href="https://github.com/Rajachainscript" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/rajakrishnank/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="btn-glow-dark px-4 py-2 rounded-xl text-xs font-medium text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </footer>
    </div>
  );
}
