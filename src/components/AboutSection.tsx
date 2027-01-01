import React, { useState } from 'react';
import {
  Cpu,
  Workflow,
  Server,
  Database,
  Cloud,
  Code2,
  BarChart3,
  Layers,
  Terminal,
  Flame,
  Boxes,
  Compass,
  Zap,
  ShieldCheck,
  Globe2,
  Sparkles,
} from 'lucide-react';

type SkillFilter = 'All' | 'AI & GenAI' | 'Backend & APIs' | 'Databases' | 'Cloud & Data';

interface SkillCard {
  name: string;
  shortMark: string;
  category: string;
  group: Exclude<SkillFilter, 'All'>;
  proficiency: number;
  barGradient: string;
  valueColor: string;
  iconColor: string;
  icon: React.ReactNode;
}

const FILTER_TABS: SkillFilter[] = [
  'All',
  'AI & GenAI',
  'Backend & APIs',
  'Databases',
  'Cloud & Data',
];

const SKILLS: SkillCard[] = [
  {
    name: 'Python',
    shortMark: 'py',
    category: 'Language',
    group: 'Backend & APIs',
    proficiency: 92,
    barGradient: 'from-[#10B981] to-[#34D399]',
    valueColor: 'text-[#34D399]',
    iconColor: 'text-[#34D399]',
    icon: <Code2 size={20} />,
  },
  {
    name: 'LangGraph',
    shortMark: 'lg',
    category: 'Agentic AI',
    group: 'AI & GenAI',
    proficiency: 88,
    barGradient: 'from-[#7C3AED] to-[#C084FC]',
    valueColor: 'text-[#C084FC]',
    iconColor: 'text-[#C084FC]',
    icon: <Workflow size={20} />,
  },
  {
    name: 'LLMs & RAG',
    shortMark: 'rg',
    category: 'GenAI',
    group: 'AI & GenAI',
    proficiency: 90,
    barGradient: 'from-[#F59E0B] to-[#FBBF24]',
    valueColor: 'text-[#FBBF24]',
    iconColor: 'text-[#FBBF24]',
    icon: <Sparkles size={20} />,
  },
  {
    name: 'FastAPI',
    shortMark: 'fa',
    category: 'Backend',
    group: 'Backend & APIs',
    proficiency: 89,
    barGradient: 'from-[#3B82F6] to-[#818CF8]',
    valueColor: 'text-[#818CF8]',
    iconColor: 'text-[#818CF8]',
    icon: <Zap size={20} />,
  },
  {
    name: 'PostgreSQL',
    shortMark: 'pg',
    category: 'Database',
    group: 'Databases',
    proficiency: 82,
    barGradient: 'from-[#06B6D4] to-[#22D3EE]',
    valueColor: 'text-[#22D3EE]',
    iconColor: 'text-[#22D3EE]',
    icon: <Database size={20} />,
  },
  {
    name: 'LangChain',
    shortMark: 'lc',
    category: 'GenAI',
    group: 'AI & GenAI',
    proficiency: 86,
    barGradient: 'from-[#6366F1] to-[#A78BFA]',
    valueColor: 'text-[#A78BFA]',
    iconColor: 'text-[#A78BFA]',
    icon: <Layers size={20} />,
  },
  {
    name: 'PyTorch',
    shortMark: 'pt',
    category: 'AI / ML',
    group: 'AI & GenAI',
    proficiency: 78,
    barGradient: 'from-[#84CC16] to-[#A3E635]',
    valueColor: 'text-[#A3E635]',
    iconColor: 'text-[#A3E635]',
    icon: <Flame size={20} />,
  },
  {
    name: 'ChromaDB',
    shortMark: 'ch',
    category: 'Vector DB',
    group: 'Databases',
    proficiency: 85,
    barGradient: 'from-[#0EA5E9] to-[#38BDF8]',
    valueColor: 'text-[#38BDF8]',
    iconColor: 'text-[#38BDF8]',
    icon: <Compass size={20} />,
  },
  {
    name: 'Hugging Face',
    shortMark: 'hf',
    category: 'NLP',
    group: 'AI & GenAI',
    proficiency: 80,
    barGradient: 'from-[#F59E0B] to-[#FCD34D]',
    valueColor: 'text-[#FCD34D]',
    iconColor: 'text-[#FCD34D]',
    icon: <Cpu size={20} />,
  },
  {
    name: 'Flask & REST',
    shortMark: 'fl',
    category: 'Backend',
    group: 'Backend & APIs',
    proficiency: 84,
    barGradient: 'from-[#10B981] to-[#6EE7B7]',
    valueColor: 'text-[#6EE7B7]',
    iconColor: 'text-[#6EE7B7]',
    icon: <Server size={20} />,
  },
  {
    name: 'Redis',
    shortMark: 'rd',
    category: 'Cache',
    group: 'Databases',
    proficiency: 76,
    barGradient: 'from-[#8B5CF6] to-[#E879F9]',
    valueColor: 'text-[#E879F9]',
    iconColor: 'text-[#E879F9]',
    icon: <Terminal size={20} />,
  },
  {
    name: 'Docker',
    shortMark: 'dk',
    category: 'DevOps',
    group: 'Cloud & Data',
    proficiency: 80,
    barGradient: 'from-[#38BDF8] to-[#818CF8]',
    valueColor: 'text-[#38BDF8]',
    iconColor: 'text-[#38BDF8]',
    icon: <Boxes size={20} />,
  },
  {
    name: 'AWS & GCP',
    shortMark: 'cl',
    category: 'Cloud',
    group: 'Cloud & Data',
    proficiency: 75,
    barGradient: 'from-[#06B6D4] to-[#67E8F9]',
    valueColor: 'text-[#67E8F9]',
    iconColor: 'text-[#67E8F9]',
    icon: <Cloud size={20} />,
  },
  {
    name: 'SQL',
    shortMark: 'sq',
    category: 'Language',
    group: 'Databases',
    proficiency: 85,
    barGradient: 'from-[#6366F1] to-[#60A5FA]',
    valueColor: 'text-[#60A5FA]',
    iconColor: 'text-[#60A5FA]',
    icon: <ShieldCheck size={20} />,
  },
  {
    name: 'Scikit-learn',
    shortMark: 'sk',
    category: 'AI / ML',
    group: 'AI & GenAI',
    proficiency: 79,
    barGradient: 'from-[#F97316] to-[#FBBF24]',
    valueColor: 'text-[#FBBF24]',
    iconColor: 'text-[#FBBF24]',
    icon: <Globe2 size={20} />,
  },
  {
    name: 'Power BI & ETL',
    shortMark: 'bi',
    category: 'Analytics',
    group: 'Cloud & Data',
    proficiency: 82,
    barGradient: 'from-[#A855F7] to-[#EC4899]',
    valueColor: 'text-[#E879F9]',
    iconColor: 'text-[#E879F9]',
    icon: <BarChart3 size={20} />,
  },
];

export const AboutSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.group === activeFilter);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 py-24 px-6 sm:px-10 bg-matrix-grid border-t border-indigo-400/10 overflow-hidden"
    >
      {/* Subtle violet glow behind section header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[260px] bg-violet-600/12 blur-[120px] rounded-full"
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Centered Header matching Reference 2 */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2
            className="font-display font-bold tracking-[0.06em] uppercase text-gradient-matrix"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
          >
            Technical Skills
          </h2>
          <p className="mt-3 font-mono text-sm sm:text-[15px] text-slate-300">
            Production frameworks, AI architectures, and engineering stack.
          </p>
        </div>

        {/* Concise Personal Summary Strip */}
        <div className="card-surface rounded-2xl p-6 sm:p-8 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-3xl">
            I’m <span className="text-white font-semibold">Raja Krishnan</span>, an AI/ML Engineer with over 1 year of hands-on experience delivering production LLM applications, RAG pipelines, and autonomous multi-agent workflows for international UK clients at{' '}
            <span className="text-[#D8B4FE] font-medium">Monarch Global Group</span> and custom NLP APIs at{' '}
            <span className="text-[#D8B4FE] font-medium">Chainscript Technologies</span>.
          </p>

          <div className="flex flex-wrap items-center gap-6 shrink-0 font-mono tabular-nums">
            <div>
              <div className="text-xl font-bold text-white">1+ Yr</div>
              <div className="text-[11px] text-slate-400">AI Engineering</div>
            </div>
            <div className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <div className="text-xl font-bold text-white">10+</div>
              <div className="text-[11px] text-slate-400">Deployed Systems</div>
            </div>
            <div className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <div className="text-xl font-bold text-white">UK</div>
              <div className="text-[11px] text-slate-400">Client Delivery</div>
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-purple-500/20 text-[#E9D5FF] border border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.22)]'
                    : 'bg-[#0E1022]/80 text-slate-400 border border-white/10 hover:text-white hover:border-indigo-400/35'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 4-Column Skill Matrix Grid matching Reference 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="card-surface rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(76,29,149,0.22)] flex flex-col justify-between min-h-[172px]"
            >
              {/* Top Row: Icon tile + Category tag */}
              <div className="flex items-start justify-between gap-3 mb-5">
                <div
                  className={`w-11 h-11 rounded-xl bg-[#090B1A] border border-white/10 flex items-center justify-center ${skill.iconColor}`}
                >
                  {skill.icon}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-medium text-slate-400 whitespace-nowrap shrink-0">
                  {skill.category}
                </span>
              </div>

              {/* Skill Title */}
              <div className="mb-4">
                <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                  {skill.name}
                </h3>
              </div>

              {/* Bottom Proficiency Row & Gradient Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-400">Proficiency</span>
                  <span className={`font-mono font-semibold tabular-nums ${skill.valueColor}`}>
                    {skill.proficiency}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${skill.barGradient}`}
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
