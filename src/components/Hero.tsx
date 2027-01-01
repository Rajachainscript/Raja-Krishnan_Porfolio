import React, { useEffect, useState } from 'react';
import { ExternalLink, Mail, Github, Linkedin } from 'lucide-react';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const ROTATING_ROLES = [
  'Multi-Agent Systems & RAG Pipelines',
  'Production LLM & FastAPI Backends',
  'Enterprise AI Workflow Automation',
];

const HERO_STACK = ['Python', 'FastAPI', 'LangGraph', 'RAG'];

const HeroIllustration: React.FC = () => (
  <div className="relative w-full max-w-[460px] mx-auto select-none animate-float-slow">
    {/* Soft ambient glow behind illustration */}
    <div
      aria-hidden="true"
      className="absolute inset-8 rounded-full bg-indigo-500/20 blur-[90px] pointer-events-none"
    />
    <svg
      viewBox="0 0 500 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative z-10 w-full h-auto drop-shadow-[0_24px_48px_rgba(30,27,75,0.65)]"
      role="img"
      aria-label="Illustration of a full-stack AI engineering workstation with cloud services, code windows, and mobile interface"
    >
      <defs>
        <linearGradient id="screenGrad" x1="120" y1="130" x2="360" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#5B5CE6" />
          <stop offset="100%" stopColor="#3B3F9E" />
        </linearGradient>
        <linearGradient id="tealCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EE7C8" />
          <stop offset="100%" stopColor="#3B9B9C" />
        </linearGradient>
        <linearGradient id="cloudCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DE2C6" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#438796" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="phoneGrad" x1="330" y1="215" x2="405" y2="345" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4C3B99" />
          <stop offset="100%" stopColor="#26205E" />
        </linearGradient>
        <linearGradient id="standGrad" x1="210" y1="305" x2="275" y2="345" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="gearLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* Large top-right gear */}
      <g transform="translate(335, 118)" opacity="0.9">
        <path
          d="M-8-46h16l4 13a34 34 0 0 1 11 4.5l12-6.5 11.3 11.3-6.5 12A34 34 0 0 1 42.3-3l13 4v16l-13 4a34 34 0 0 1-4.5 11l6.5 12-11.3 11.3-12-6.5a34 34 0 0 1-11 4.5l-4 13H-8l-4-13a34 34 0 0 1-11-4.5l-12 6.5L-46.3 44l6.5-12a34 34 0 0 1-4.5-11l-13-4V1l13-4a34 34 0 0 1 4.5-11l-6.5-12L-35-37.3l12 6.5a34 34 0 0 1 11-4.5l4-13Z"
          fill="url(#gearLight)"
        />
        <circle cx="0" cy="9" r="19" fill="#0B0C20" />
      </g>

      {/* Medium bottom-left gear */}
      <g transform="translate(120, 290)" opacity="0.92">
        <path
          d="M-6-36h12l3 10a26 26 0 0 1 8.5 3.5l9-5 8.5 8.5-5 9a26 26 0 0 1 3.5 8.5l10 3v12l-10 3a26 26 0 0 1-3.5 8.5l5 9-8.5 8.5-9-5a26 26 0 0 1-8.5 3.5l-3 10H-6l-3-10a26 26 0 0 1-8.5-3.5l-9 5-8.5-8.5 5-9a26 26 0 0 1-3.5-8.5l-10-3v-12l10-3a26 26 0 0 1 3.5-8.5l-5-9 8.5-8.5 9 5a26 26 0 0 1 8.5-3.5l3-10Z"
          fill="url(#gearLight)"
        />
        <circle cx="0" cy="6" r="14" fill="#0B0C20" />
      </g>

      {/* Small right gear */}
      <g transform="translate(415, 198)" opacity="0.88">
        <path
          d="M-4-24h8l2 7a17 17 0 0 1 6 2.5l6-3.5 5.6 5.6-3.5 6a17 17 0 0 1 2.5 6l7 2v8l-7 2a17 17 0 0 1-2.5 6l3.5 6-5.6 5.6-6-3.5a17 17 0 0 1-6 2.5l-2 7h-8l-2-7a17 17 0 0 1-6-2.5l-6 3.5-5.6-5.6 3.5-6a17 17 0 0 1-2.5-6l-7-2v-8l7-2a17 17 0 0 1 2.5-6l-3.5-6 5.6-5.6 6 3.5a17 17 0 0 1 6-2.5l2-7Z"
          fill="#CBD5E1"
        />
        <circle cx="0" cy="4" r="9" fill="#0B0C20" />
      </g>

      {/* Base shadow ellipse */}
      <ellipse cx="265" cy="356" rx="145" ry="12" fill="#CBD5E1" fillOpacity="0.18" />

      {/* Monitor stand */}
      <path d="M214 306 H274 L288 346 H200 L214 306 Z" fill="url(#standGrad)" />
      <rect x="180" y="344" width="128" height="10" rx="5" fill="#E2E8F0" />

      {/* Monitor outer body */}
      <rect x="118" y="132" width="252" height="178" rx="18" fill="#1E2142" stroke="#6366F1" strokeWidth="1.5" strokeOpacity="0.45" />
      <rect x="128" y="142" width="232" height="140" rx="10" fill="url(#screenGrad)" />
      {/* Chin */}
      <path d="M118 286 H370 V296 C370 304 363 310 354 310 H134 C125 310 118 304 118 296 V286 Z" fill="#E2E8F0" />
      <circle cx="244" cy="298" r="3" fill="#64748B" />

      {/* Code lines inside monitor */}
      <rect x="150" y="160" width="90" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.32" />
      <rect x="150" y="178" width="142" height="7" rx="3.5" fill="#A5B4FC" fillOpacity="0.38" />
      <rect x="150" y="194" width="112" height="7" rx="3.5" fill="#A5B4FC" fillOpacity="0.28" />
      <rect x="150" y="210" width="154" height="7" rx="3.5" fill="#7DE2C6" fillOpacity="0.35" />
      <rect x="314" y="196" width="28" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.65" />
      <rect x="314" y="207" width="18" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.45" />

      {/* Floating top code window card */}
      <g>
        <rect x="164" y="138" width="156" height="58" rx="10" fill="#232250" fillOpacity="0.94" stroke="#6EE7C8" strokeWidth="2.5" />
        <rect x="182" y="156" width="22" height="4" rx="2" fill="#E2E8F0" />
        <rect x="208" y="156" width="10" height="4" rx="2" fill="#A78BFA" />
        <rect x="182" y="168" width="8" height="4" rx="2" fill="#6EE7C8" />
        <rect x="195" y="168" width="26" height="4" rx="2" fill="#FDE68A" />
        <rect x="182" y="180" width="44" height="4" rx="2" fill="#94A3B8" />
      </g>

      {/* Small floating terminal badge (top-left) */}
      <g>
        <rect x="86" y="102" width="60" height="40" rx="10" fill="#1F244E" stroke="#6EE7C8" strokeWidth="2" />
        <rect x="100" y="119" width="12" height="4" rx="2" fill="#E2E8F0" />
        <rect x="116" y="119" width="16" height="4" rx="2" fill="#818CF8" />
      </g>

      {/* Floating gear badge (left) */}
      <g>
        <rect x="78" y="176" width="66" height="66" rx="12" fill="url(#tealCard)" />
        <g transform="translate(111, 209)">
          <path
            d="M-3-18h6l1.5 5a13 13 0 0 1 4.5 2l4.5-2.5 4.2 4.2-2.5 4.5a13 13 0 0 1 2 4.5l5 1.5v6l-5 1.5a13 13 0 0 1-2 4.5l2.5 4.5-4.2 4.2-4.5-2.5a13 13 0 0 1-4.5 2l-1.5 5H-3l-1.5-5a13 13 0 0 1-4.5-2l-4.5 2.5-4.2-4.2 2.5-4.5a13 13 0 0 1-2-4.5l-5-1.5v-6l5-1.5a13 13 0 0 1 2-4.5l-2.5-4.5 4.2-4.2 4.5 2.5a13 13 0 0 1 4.5-2l1.5-5Z"
            fill="#FFFFFF"
          />
          <circle cx="0" cy="0" r="6" fill="#4BA89F" />
        </g>
      </g>

      {/* Floating cloud download badge (top-right) */}
      <g>
        <rect x="336" y="96" width="84" height="78" rx="14" fill="url(#cloudCard)" stroke="#A7F3D0" strokeWidth="1" strokeOpacity="0.4" />
        <path
          d="M362 140h34a11 11 0 0 0 1.5-21.9 15 15 0 0 0-29-3.6 10 10 0 0 0-6.5 25.5Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M378 134v18m0 0l-6-6m6 6l6-6"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Floating code bracket badge (bottom-center-left) */}
      <g>
        <rect x="132" y="256" width="88" height="62" rx="12" fill="url(#tealCard)" />
        <path
          d="M164 277l-11 10 11 10M188 277l11 10-11 10M180 272l-8 30"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Companion mobile phone (bottom-right) */}
      <g>
        <rect x="336" y="218" width="76" height="136" rx="14" fill="url(#phoneGrad)" stroke="#818CF8" strokeWidth="1.5" strokeOpacity="0.45" />
        <rect x="364" y="227" width="20" height="3" rx="1.5" fill="#94A3B8" fillOpacity="0.6" />
        <rect x="346" y="246" width="56" height="80" rx="8" fill="#5EEAD4" fillOpacity="0.72" />
        <circle cx="374" cy="286" r="20" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />
        <circle cx="374" cy="286" r="12" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.95" />
        <rect x="358" y="338" width="32" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.7" />
      </g>
    </svg>
  </div>
);

export const Hero: React.FC<HeroProps> = ({ onNavigateSection }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-hero-grid overflow-hidden"
    >
      {/* Ambient radial purple/violet & indigo blooms matching Reference 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#4C1D95]/30 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[22%] w-[420px] h-[300px] rounded-full bg-[#A855F7]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-[#1E3A8A]/25 blur-[140px]"
      />
      {/* Seamless bottom blend into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#060617]"
      />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Soft glowing eyebrow indicator */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1A1038]/80 border border-purple-400/35 shadow-[0_0_24px_rgba(168,85,247,0.28)] text-xs font-medium text-[#D8B4FE] mb-7">
              Open to AI Engineering Roles
            </div>

            {/* Bold Stacked Headline */}
            <h1
              className="font-display font-bold tracking-[-0.03em] leading-[1.03] text-white"
              style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.75rem)' }}
            >
              <span className="block">AI Engineer</span>
              <span className="block text-gradient-brand mt-1">
                LLM &amp; Agentic
              </span>
              <span className="block text-gradient-brand">
                Systems
              </span>
            </h1>

            {/* Subtitle Role Line with Caret */}
            <div className="mt-6 flex items-center gap-1 text-lg sm:text-xl text-slate-200 font-normal min-h-[1.75rem]">
              <span>{ROTATING_ROLES[roleIndex]}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-5 bg-[#C084FC] animate-caret ml-0.5"
              />
            </div>

            {/* Concise Bio */}
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-lg">
              I build production LLM pipelines, autonomous multi-agent workflows, and scalable FastAPI backends with measurable enterprise impact.
            </p>

            {/* Core Stack Tags (strictly un-overcrowded 4 items like Reference 1) */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {HERO_STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-1.5 rounded-full bg-[#0F1024]/90 border border-white/12 text-xs sm:text-[13px] font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Two Glowing Dark Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigateSection('projects')}
                className="btn-glow-dark inline-flex items-center gap-2.5 px-7 py-3 rounded-xl text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Projects</span>
                <ExternalLink size={15} className="text-slate-200" />
              </button>

              <button
                onClick={() => onNavigateSection('contact')}
                className="btn-glow-dark inline-flex items-center gap-2.5 px-7 py-3 rounded-xl text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Contact</span>
                <Mail size={15} className="text-slate-200" />
              </button>
            </div>

            {/* Social Glow Tiles */}
            <div className="mt-7 flex items-center gap-3.5">
              <a
                href="https://github.com/Rajachainscript"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="social-glow-tile w-10 h-10 rounded-xl flex items-center justify-center text-slate-200 hover:text-white"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/rajakrishnank/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="social-glow-tile w-10 h-10 rounded-xl flex items-center justify-center text-slate-200 hover:text-white"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:rajakrishnan2003@zohomail.in"
                aria-label="Send email"
                className="social-glow-tile w-10 h-10 rounded-xl flex items-center justify-center text-slate-200 hover:text-white"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right Workstation Illustration Column */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
};
