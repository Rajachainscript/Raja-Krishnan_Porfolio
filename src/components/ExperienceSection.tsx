import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2, MapPin, Globe2, Workflow, Zap } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      role: 'AI Specialist',
      company: 'Monarch Global Group',
      duration: 'Jul 2025 – Aug 2026',
      tenure: '1 Year',
      location: 'Coimbatore · UK Client Collaborations',
      type: 'Full-Time',
      accentText: 'text-[#C084FC]',
      highlights: [
        'Architected and deployed production-grade LLM applications and autonomous AI agent pipelines using Python and LangChain.',
        'Developed AI agents for social media content generation, email orchestration, Google Ads, and SEO optimization.',
        'Collaborated directly with UK clients on technical requirements, scoping, and end-to-end AI integration.',
        'Built a Retrieval-Augmented Generation (RAG) application with LangChain and Pinecone, reducing customer support response times by 30%.',
      ],
      techStack: ['LangGraph', 'LangChain', 'FastAPI', 'Pinecone', 'ChromaDB', 'PostgreSQL', 'Docker', 'Redis'],
    },
    {
      role: 'AI Python Developer Intern',
      company: 'Chainscript Technologies',
      duration: 'Jan 2025 – Jun 2025',
      tenure: '6 Months',
      location: 'Chennai, Tamil Nadu, India',
      type: 'Internship',
      accentText: 'text-[#38BDF8]',
      highlights: [
        'Developed custom Python AI applications integrating machine learning, NLP, and Generative AI with pre-trained Hugging Face Transformer models.',
        'Built REST APIs using Flask and interactive chatbots with NLP intent recognition and sentiment analysis.',
        'Performed data preprocessing, model integration, testing, debugging, and built AI automation and analytics dashboards alongside backend teams.',
      ],
      techStack: ['Python', 'Flask', 'Hugging Face', 'NLP', 'Scikit-learn', 'PyTorch', 'REST APIs', 'SQL'],
    },
  ];

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 py-24 px-6 sm:px-10 bg-hero-grid border-t border-indigo-400/10 overflow-hidden"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-600/15 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-32 w-[420px] h-[420px] rounded-full bg-fuchsia-600/10 blur-[140px]"
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2
            className="font-display font-bold tracking-[0.04em] uppercase text-gradient-matrix"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
          >
            Experience
          </h2>
          <p className="mt-3 font-mono text-sm sm:text-[15px] text-slate-300">
            Hands-on AI engineering delivery across production roles and internships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Timeline */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative pl-7 sm:pl-9 border-l border-indigo-400/25 space-y-8">
              {experiences.map((exp) => (
                <div key={exp.company} className="relative">
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[35px] sm:-left-[43px] top-7 w-4 h-4 rounded-full bg-[#050514] border-2 border-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.7)]"
                  />

                  <article className="card-surface rounded-2xl p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(76,29,149,0.2)]">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                          <span className={`font-medium ${exp.accentText}`}>{exp.type}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-200 mt-1.5 font-medium">
                          <Building2 size={15} className="text-[#818CF8]" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-300 bg-[#090B1A] border border-white/10 px-3.5 py-2 rounded-xl shrink-0">
                        <Calendar size={13} className="text-[#C084FC]" />
                        <span>{exp.duration}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-[#D8B4FE]">{exp.tenure}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 pt-5 border-t border-white/10">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                          <CheckCircle2 size={15} className="text-[#A78BFA] shrink-0 mt-1" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/10">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#090B1A] border border-white/10 text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Engineering Focus */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-mono text-[#C084FC] mb-4">
                <Briefcase size={14} />
                <span>Core Delivery Strengths</span>
              </div>

              <h3 className="font-display text-xl font-semibold text-white mb-3">
                Production-Grade AI Execution
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Shipping reliable LLM workflows from scoping with international stakeholders to deployment and observability.
              </p>

              <div className="space-y-4 pt-5 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#090B1A] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Globe2 size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">International UK Delivery</div>
                    <div className="text-xs text-slate-400 mt-0.5">Direct technical scoping and integration</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#090B1A] border border-white/10 text-[#C084FC] flex items-center justify-center shrink-0">
                    <Workflow size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Agentic Orchestration</div>
                    <div className="text-xs text-slate-400 mt-0.5">LangGraph state graphs &amp; human approval gates</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#090B1A] border border-white/10 text-[#34D399] flex items-center justify-center shrink-0">
                    <Zap size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Low-Latency Pipelines</div>
                    <div className="text-xs text-slate-400 mt-0.5">Async FastAPI workers &amp; vector search caching</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
