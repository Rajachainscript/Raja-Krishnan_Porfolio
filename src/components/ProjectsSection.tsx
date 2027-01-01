import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Lock,
  Building2,
  Code2,
  Bot,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import { ProjectData, ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  onOpenContact: () => void;
}

const PERSONAL_PROJECTS: ProjectData[] = [
  {
    id: 'detectpilot-ai',
    title: 'DetectPilot AI',
    subtitle:
      'Your Intelligent AI Career Assistant — full-stack agentic career platform for ATS resume optimization, semantic job matching, cover letter generation, and outcome tracking.',
    tag: 'Agentic Career Platform',
    ownership: 'personal',
    gradient: 'from-[#12142B] to-[#0D0F22]',
    image: '/assets/aistudio/Gemini_Generated_Image_9f33c3b4aec82acc_7700bea4.png',
    imageBg: '#22194B',
    liveUrl: 'https://detectpiolot.onrender.com/',
    githubUrl: 'https://github.com/Rajachainscript/DetectPiolot',
    summary:
      'DetectPilot AI — Your Intelligent AI Career Assistant. A full-stack agentic career platform that parses candidate resumes, extracts verified technical skills, discovers roles across authorized ATS job feeds, calculates multi-factor semantic compatibility scores, optimizes ATS resumes with PDF/DOCX export, generates editable cover letters, enforces explicit two-step human approval before submission, and tracks application outcomes.',
    challenge:
      'Automating end-to-end job discovery and resume tailoring without fabricating candidate skills, breaking ATS formatting, or submitting applications without explicit user consent.',
    solution:
      'Engineered a multi-stage agentic pipeline that parses resumes into verified skill graphs, ranks authorized ATS feeds with multi-factor semantic scoring, exports tailored ATS-safe PDF/DOCX resumes and editable cover letters, and enforces strict two-step human-in-the-loop approval gates prior to submission.',
    architecture: [
      'Resume parser & verified technical skill extractor',
      'Authorized ATS feed discovery & semantic match scoring',
      'ATS resume optimizer with PDF/DOCX & cover letter export',
      'Explicit two-step human approval & outcome tracker',
    ],
    techStack: ['Python', 'FastAPI', 'Agentic AI', 'LLMs', 'Semantic Search', 'PDF/DOCX'],
    metrics: [
      { label: 'Approval Gate', value: '2-Step' },
      { label: 'Resume Export', value: 'PDF/DOCX' },
      { label: 'Skill Verification', value: '100%' },
    ],
  },
  {
    id: 'mozhiva-ai',
    title: 'Mozhiva — AI Message Maker',
    subtitle:
      'Say Better. Connect Deeper. — mobile-first AI communication PWA with 8 structured tools, 12 tones, 10 languages, screenshot Smart Reply, and writing memory powered by Gemini API.',
    tag: 'AI Communication PWA',
    ownership: 'personal',
    gradient: 'from-[#12142B] to-[#0D0F22]',
    image: '/assets/aistudio/Mozhiva_AI_Communication_Brand_Mockup_60d0a964.png',
    imageBg: '#FDF1F7',
    liveUrl: 'https://mozhiva.onrender.com/',
    githubUrl: 'https://github.com/Rajachainscript/Mozhiva/',
    summary:
      'Say Better. Connect Deeper. Mozhiva is an intelligent, mobile-first AI communication assistant built as an installable Progressive Web App (PWA) with a soft white, blush-pink, and lavender swirling canvas design (plus an optional plum-midnight dark mode). All AI generation runs through server-side /api/v1/messages/* Express routes powered by the Gemini API (@google/genai).',
    challenge:
      'Delivering expressive, culturally natural messages across 10 languages and 12 tones with multimodal screenshot context while keeping API keys secure, drafts editable, and user history private.',
    solution:
      'Built server-side /api/v1/messages/* Express routes powered by @google/genai returning structured, editable JSON outputs, paired with explicit-consent screenshot Smart Reply, user-controlled Writing Memory, localStorage-first history/favorites, and full installable PWA support.',
    architecture: [
      'Server-side /api/v1/messages/* Express routes (@google/genai)',
      '8 specialized AI tools with structured JSON outputs',
      'Screenshot Smart Reply (PNG/JPEG/WebP, max 8 MB) with consent',
      'Installable PWA with offline indicator & localStorage memory',
    ],
    highlights: [
      '8 specialized AI communication tools with structured, editable JSON outputs',
      '12 tones: Professional, Friendly, Romantic, Funny, Casual, Formal, Polite, Confident, Emotional, Apologetic, Persuasive, Short and direct',
      '10 languages: English, Tamil, Hindi, Telugu, Kannada, Malayalam, French, Spanish, German, Arabic (with phonetic transliteration for non-Latin scripts)',
      'Screenshot understanding inside Smart Reply (PNG, JPEG, WebP up to 8 MB, with explicit user permission check)',
      'Personalization & Writing Memory — user-approved style notes applied to generated drafts with full review, edit, and clear controls',
      'Local-first History & Favorites saved in browser localStorage with search, filters, folders, prompt reuse, and JSON export',
      'Installable App Mode (PWA) — custom Mozhiva squircle icons (192px, 512px, maskable, Apple Touch PNG), standalone display mode, offline indicator, and in-app install guide',
      'Responsive layout — full sidebar workspace on desktop, compact header and 4-tab bottom navigation on mobile',
      'Dual themes — signature light mode and coordinated plum-midnight dark mode',
    ],
    techStack: ['Express', 'Gemini API', '@google/genai', 'PWA', 'TypeScript', 'localStorage'],
    metrics: [
      { label: 'AI Tools', value: '8' },
      { label: 'Tones', value: '12' },
      { label: 'Languages', value: '10' },
    ],
  },
  {
    id: 'passageiq',
    title: 'PassageIQ',
    subtitle:
      'Chat with PDFs, DOCX, and text documents using hybrid RAG search and verified page-level citations — processed via a real-time 7-stage SSE ingestion and vector-indexing pipeline.',
    tag: 'Enterprise Document Intelligence',
    ownership: 'personal',
    gradient: 'from-[#12142B] to-[#0D0F22]',
    image: '/assets/aistudio/PassageIQ_Document_Assistant_Dashboard_9d71f51c.png',
    imageBg: '#F4F2FF',
    imageFit: 'cover',
    liveUrl: 'https://passageiq-bhof.onrender.com/',
    githubUrl: 'https://github.com/Rajachainscript/PassageIQ',
    summary:
      'PassageIQ — Enterprise Document Intelligence & AI Knowledge Assistant. Transforms static document libraries into an interactive, citation-grounded knowledge base. Authenticated users organize files into isolated workspaces and collections, monitor live Server-Sent Events (SSE) progress during text extraction (including OCR fallback for scanned PDFs), chunking, and embedding generation, and query their documents in natural language. Answers are powered by hybrid retrieval—combining cosine vector similarity, BM25 keyword search, and Reciprocal Rank Fusion (RRF)—alongside AI document summarization, multi-document comparison, usage analytics, and audit logs.',
    challenge:
      'Turning complex multi-format corporate files (including scanned PDFs) into a trustworthy, multi-tenant Q&A system with real-time ingestion visibility and traceable page-level citations instead of ungrounded answers.',
    solution:
      'Built a full-stack chat-first platform with a real-time 7-stage SSE ingestion pipeline (parsing, OCR fallback, chunking, and vector indexing), hybrid retrieval fusing cosine similarity with BM25 via Reciprocal Rank Fusion (RRF), and isolated Cloud Firestore workspaces secured with Google Sign-In and append-only audit logs.',
    architecture: [
      '7-stage SSE ingestion (PDF/DOCX/TXT/MD, OCR, embeddings)',
      'Hybrid RAG: cosine similarity, BM25 & RRF ranking',
      'Inline source badges & verified page-level citations',
      'Isolated Firestore workspaces with append-only audit logs',
    ],
    highlights: [
      'Chat-First Document Q&A with inline source badges and verified page-level citations',
      'Real-Time 7-Stage Ingestion Pipeline (SSE progress for PDF/DOCX/TXT/MD parsing, OCR fallback, chunking, and vector indexing)',
      'Hybrid RAG Retrieval combining semantic cosine similarity, BM25 lexical search, and RRF ranking',
      'AI Summarization & Multi-Document Comparison to extract key findings and highlight differences',
      'Workspace Management & Security with Google Sign-In, isolated Cloud Firestore collections, security rules, and append-only audit logs',
      'Analytics & Job Monitoring tracking documents, queries, processing jobs, and activity history',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Firebase Auth',
      'Cloud Firestore',
      'Gemini API',
      'TanStack Query',
      'Zod',
      'Recharts',
      'SSE',
      'Multer',
    ],
    metrics: [
      { label: 'Pipeline Stages', value: '7-Stage' },
      { label: 'Retrieval', value: 'RRF' },
      { label: 'Citations', value: 'Page-Lvl' },
    ],
  },
];

const COMPANY_PROJECTS: ProjectData[] = [
  {
    id: 'social-email-agents',
    title: 'AI Social Media & Email Automation Agents',
    subtitle:
      'Autonomous multi-agent pipelines for automated content scheduling and direct email orchestration.',
    tag: 'Autonomous Multi-Agent Systems',
    ownership: 'company',
    company: 'Monarch Global Group',
    role: 'AI Specialist',
    gradient: 'from-[#0D1326] to-[#0A0F1E]',
    summary:
      'Autonomous agentic loop coordinating market research, post drafting, approval triggers, and reactive email follow-ups without manual overhead.',
    challenge:
      'Preventing agent hallucinations and loops in multi-step autonomous workflows requiring human-in-the-loop review and transactional safety.',
    solution:
      'Built a stateful LangGraph supervisory network with deterministic checkpoints, automated regression evaluators, and webhook-driven approval gates for high-stakes enterprise communications.',
    architecture: [
      'LangGraph stateful agentic execution graph',
      'Supervisor-worker agent delegation pattern',
      'Automated sentiment & brand guardrail filters',
      'Interactive human-in-the-loop email review gates',
    ],
    techStack: ['LangGraph', 'LangChain', 'Python', 'FastAPI', 'ChromaDB', 'PostgreSQL'],
    metrics: [
      { label: 'Manual Time Saved', value: '78%' },
      { label: 'Multi-Agent Steps', value: '18/loop' },
      { label: 'Error Rate', value: '< 0.2%' },
    ],
  },
  {
    id: 'google-ads-seo',
    title: 'Google Ads & SEO Automation',
    subtitle:
      'AI pipelines automating ad copy generation, performance metrics tracking, and SEO keyword optimization.',
    tag: 'AdTech & Search Intelligence',
    ownership: 'company',
    company: 'Monarch Global Group',
    role: 'AI Specialist',
    gradient: 'from-[#0D1326] to-[#0A0F1E]',
    summary:
      'Data-driven pipeline synthesizing Google Search Console APIs, high-intent keyword clustering, and automated ad copy variation generation.',
    challenge:
      'Generating hundreds of high-converting, compliant ad variants that adhere to strict Google character limits while dynamically adapting to conversion bidding trends.',
    solution:
      'Constructed custom constraint-guided decoding algorithms and programmatic evaluation loops that rank semantic ad copy against competitor density benchmarks.',
    architecture: [
      'Continuous keyword clustering & SERP scraping engine',
      'Dynamic character-constrained LLM generation',
      'Automated A/B headline performance ranking',
      'Real-time conversion telemetry feedback ingestion',
    ],
    techStack: ['Python', 'LLM Prompt Engineering', 'Google Ads API', 'SQL', 'FastAPI'],
    metrics: [
      { label: 'Ad CTR Uplift', value: '+34%' },
      { label: 'Copy Generated', value: '45k+' },
      { label: 'SEO Rank Gains', value: '+62%' },
    ],
  },
  {
    id: 'beesure-analyzer',
    title: 'BeeSure AI Business Analyzer',
    subtitle:
      'Business intelligence tool designed to process financial, operational, and performance metrics automatically.',
    tag: 'Autonomous BI',
    ownership: 'company',
    company: 'Monarch Global Group',
    role: 'AI Specialist',
    gradient: 'from-[#0D1326] to-[#0A0F1E]',
    summary:
      'Automated executive insight engine converting raw financial spreadsheets and operational metrics into actionable executive memos and anomaly alerts.',
    challenge:
      'Extracting strategic synthesis from non-standard financial ledgers without numeric calculation hallucinations or mathematical inaccuracies.',
    solution:
      'Separated analytical computation from narrative generation via tool-augmented code execution sandboxes, allowing LLMs to write and execute verified Python analysis scripts on data.',
    architecture: [
      'Tool-calling code interpreter sandbox for exact calculations',
      'Financial time-series anomaly detection algorithms',
      'Automated executive PDF/Slack memo generation',
      'Role-based multi-tenant security & data encryption',
    ],
    techStack: ['Python', 'SQL', 'FastAPI', 'Pandas', 'LLM Function Calling', 'PostgreSQL'],
    metrics: [
      { label: 'Report Generation', value: '< 15s' },
      { label: 'Calculation Accuracy', value: '100%' },
      { label: 'Weekly Hours Saved', value: '25 hrs' },
    ],
  },
];

const COMPANY_ICONS: Record<string, React.ReactNode> = {
  'social-email-agents': <Bot size={22} />,
  'google-ads-seo': <TrendingUp size={22} />,
  'beesure-analyzer': <BarChart3 size={22} />,
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 py-24 px-6 sm:px-10 bg-matrix-grid border-t border-indigo-400/10 overflow-hidden"
    >
      {/* Subtle violet & cyan ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/6 right-0 w-[500px] h-[420px] rounded-full bg-purple-600/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-0 w-[460px] h-[380px] rounded-full bg-sky-500/10 blur-[145px]"
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Main Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2
            className="font-display font-bold tracking-[0.04em] uppercase text-gradient-matrix"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
          >
            Projects
          </h2>
          <p className="mt-3 font-mono text-sm sm:text-[15px] text-slate-300">
            Independent open-source products and proprietary enterprise systems.
          </p>
        </div>

        {/* ============================================================
            GROUP 1: PERSONAL & OPEN-SOURCE PROJECTS (3-Column Visual Grid)
           ============================================================ */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-purple-400/20">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#141033] border border-purple-400/35 text-[#C084FC] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <Code2 size={19} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                  Personal Projects
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Independent builds with public GitHub repositories and live deployments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#D8B4FE] shrink-0">
              <span>Open Source &amp; Live</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums text-slate-300">03 Builds</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERSONAL_PROJECTS.map((proj, idx) => (
              <article
                key={proj.id}
                className="card-surface group rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(139,92,246,0.25)]"
              >
                <div>
                  {/* Clean Meta Row */}
                  <div className="flex items-center justify-between gap-2 text-xs mb-4">
                    <span className="font-mono text-[#C084FC] truncate">{proj.tag}</span>
                    <span className="font-mono tabular-nums text-slate-500 shrink-0">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Product Showcase Preview */}
                  {proj.image && (
                    <div
                      className="mb-5 h-48 w-full rounded-xl overflow-hidden border border-white/10 flex items-center justify-center"
                      style={{ backgroundColor: proj.imageBg || '#22194B' }}
                    >
                      <img
                        src={proj.image}
                        alt={`${proj.title} showcase`}
                        referrerPolicy="no-referrer"
                        className={
                          proj.imageFit === 'cover'
                            ? 'w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200'
                            : 'h-full w-auto object-contain group-hover:scale-[1.03] transition-transform duration-200'
                        }
                      />
                    </div>
                  )}

                  {/* Title & Summary */}
                  <h4 className="font-display text-xl font-bold text-white tracking-tight mb-2.5 group-hover:text-[#E9D5FF] transition-colors">
                    {proj.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {proj.subtitle}
                  </p>

                  {/* Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#070816] border border-white/8 mb-5 text-center">
                    {proj.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="font-display text-sm sm:text-base font-bold text-white tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.techStack.length > 4 && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-md text-slate-400">
                        +{proj.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Demo + GitHub + Case Study Actions */}
                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div
                    className={`grid gap-2 ${
                      proj.liveUrl && proj.githubUrl ? 'grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] hover:opacity-95 text-white font-semibold text-xs tracking-tight transition-opacity flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-[#090B1A] hover:bg-[#141736] border border-white/12 text-slate-200 hover:text-white font-medium text-xs tracking-tight transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="btn-glow-dark w-full py-2.5 px-4 rounded-xl text-white font-medium text-xs tracking-tight flex items-center justify-between group/btn cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <ArrowRight
                      size={14}
                      className="text-[#C084FC] group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ============================================================
            GROUP 2: PROFESSIONAL / INDUSTRY WORK (Editorial Case-Study Rows)
           ============================================================ */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-sky-400/20">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0B172A] border border-sky-400/30 text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_20px_rgba(56,189,248,0.16)]">
                <Building2 size={19} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                  Professional Work Experience
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Production AI systems delivered at Monarch Global Group. Source code and live apps remain private under company ownership.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#7DD3FC] shrink-0">
              <Lock size={13} />
              <span>Company-Owned · Private Code</span>
            </div>
          </div>

          {/* Distinct Horizontal Case-Study Layout */}
          <div className="space-y-5">
            {COMPANY_PROJECTS.map((proj, idx) => (
              <article
                key={proj.id}
                className="group rounded-2xl p-6 sm:p-7 bg-[#0B1122]/90 border border-sky-400/15 hover:border-sky-400/40 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(14,116,144,0.16)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left: Identity, Summary & Tech Stack */}
                  <div className="lg:col-span-6 space-y-3.5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#070D1B] border border-sky-400/25 text-[#38BDF8] flex items-center justify-center shrink-0">
                        {COMPANY_ICONS[proj.id] || <Building2 size={20} />}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-0.5">
                          <span className="font-mono text-[#7DD3FC]">{proj.tag}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span>{proj.company}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="font-mono tabular-nums text-slate-500">
                            0{idx + 4}
                          </span>
                        </div>
                        <h4 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-[#E0F2FE] transition-colors">
                          {proj.title}
                        </h4>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {proj.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#070D1B] border border-sky-400/15 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Middle: Impact Metrics */}
                  <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3 lg:border-l lg:border-r lg:border-white/10 lg:px-6 py-3 lg:py-1">
                    {proj.metrics.map((m, i) => (
                      <div key={i} className="lg:flex lg:items-baseline lg:justify-between gap-2 text-center lg:text-left">
                        <span className="block lg:inline text-[11px] text-slate-400">
                          {m.label}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-white tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Right: Private Ownership Notice + Case Study Action */}
                  <div className="lg:col-span-3 flex flex-col justify-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400 lg:justify-end">
                      <Lock size={13} className="text-[#38BDF8] shrink-0" />
                      <span>Proprietary · No public link</span>
                    </div>

                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#071022] hover:bg-[#0D1E3A] border border-sky-400/30 hover:border-sky-300/60 text-white font-medium text-xs tracking-tight transition-colors flex items-center justify-between group/btn cursor-pointer"
                    >
                      <span>View Architecture</span>
                      <ArrowRight
                        size={14}
                        className="text-[#38BDF8] group-hover/btn:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={onOpenContact}
      />
    </section>
  );
};
