import React from 'react';
import { X, CheckCircle2, ArrowRight, ExternalLink, Github, Lock, Building2 } from 'lucide-react';

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  gradient: string;
  image?: string;
  imageBg?: string;
  imageFit?: 'contain' | 'cover';
  liveUrl?: string;
  githubUrl?: string;
  ownership?: 'personal' | 'company';
  company?: string;
  role?: string;
  summary: string;
  challenge: string;
  solution: string;
  architecture: string[];
  highlights?: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03030D]/85 backdrop-blur-xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 p-6 sm:p-10 rounded-3xl bg-[#0D0F21] border border-indigo-400/25 text-slate-100 shadow-[0_24px_80px_rgba(15,10,50,0.85)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close case study"
        >
          <X size={20} />
        </button>

        {/* Header with optional Showcase Image */}
        {project.image && project.imageFit === 'cover' ? (
          <div className="mb-6">
            <div className="mb-5 pr-8">
              <div className="text-xs font-mono text-[#C084FC] mb-2">
                {project.tag}
              </div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
              >
                {project.title}
              </h2>
            </div>
            <div
              className="w-full aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-lg"
              style={{ backgroundColor: project.imageBg || '#F4F2FF' }}
            >
              <img
                src={project.image}
                alt={`${project.title} dashboard preview`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6 pr-8">
            {project.image && (
              <div
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-white/15 shrink-0 shadow-lg flex items-center justify-center"
                style={{ backgroundColor: project.imageBg || '#22194B' }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div>
              <div className="text-xs font-mono text-[#C084FC] mb-2">
                {project.tag}
              </div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
              >
                {project.title}
              </h2>
            </div>
          </div>
        )}

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
          {project.summary || project.subtitle}
        </p>

        {/* Live Demo & GitHub Links — or Proprietary Ownership Notice */}
        {project.ownership === 'company' ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#070816] border border-cyan-400/20 mb-8 text-xs text-slate-300">
            <div className="flex items-start sm:items-center gap-2.5">
              <Lock size={15} className="text-[#38BDF8] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-white">Company-Owned System</strong>
                {project.company ? ` (${project.company})` : ''} — source code and live deployment are private.
              </span>
            </div>
            {project.role && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7DD3FC] shrink-0">
                <Building2 size={13} />
                {project.role}
              </span>
            )}
          </div>
        ) : (
          (project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 mb-8">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#C084FC] hover:opacity-95 text-white font-semibold text-xs tracking-tight shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all"
                >
                  <span>Open Live App</span>
                  <ExternalLink size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium text-xs tracking-tight"
                >
                  <Github size={14} />
                  <span>View GitHub Repository</span>
                </a>
              )}
            </div>
          )
        )}

        {/* Metrics Bar */}
        <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl bg-[#070816] border border-white/10 mb-8 text-center">
          {project.metrics.map((m, i) => (
            <div key={i}>
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums">
                {m.value}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6 text-sm text-slate-300">
          <div>
            <h3 className="text-xs font-mono text-[#C084FC] mb-2">
              The Engineering Challenge
            </h3>
            <p className="leading-relaxed bg-[#070816]/80 p-4 rounded-xl border border-white/10">
              {project.challenge}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#C084FC] mb-2">
              Architectural Solution
            </h3>
            <p className="leading-relaxed bg-[#070816]/80 p-4 rounded-xl border border-white/10">
              {project.solution}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#C084FC] mb-2">
              Core Technical Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.architecture.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#070816] border border-white/10 text-xs text-slate-200"
                >
                  <CheckCircle2 size={14} className="text-[#34D399] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="text-xs font-mono text-[#C084FC] mb-2">
                Features &amp; Highlights
              </h3>
              <ul className="space-y-2 bg-[#070816]/80 p-4 rounded-xl border border-white/10">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                    <span className="text-[#A78BFA] mt-0.5 shrink-0">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono text-[#C084FC] mb-2">
              Technologies &amp; Infrastructure
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#161336] border border-indigo-400/25 text-xs font-mono text-[#DDD6FE]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#C084FC] hover:opacity-95 text-white font-semibold text-xs tracking-tight shadow-[0_0_24px_rgba(139,92,246,0.35)] flex items-center gap-2 cursor-pointer transition-all"
          >
            <span>Discuss Similar Architecture</span>
            <ArrowRight size={14} />
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
