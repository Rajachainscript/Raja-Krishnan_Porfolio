import React from 'react';
import { GraduationCap, Award, Building2, CheckCircle2 } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const certifications = [
    {
      institution: 'Harvard University',
      title: 'CS50: Introduction to Computer Science with Python',
      focus: 'Computer Science & Python',
      accent: 'text-[#34D399]',
      skills: ['Python Foundations', 'OOP', 'Algorithms', 'Data Structures', 'Testing & Debugging'],
    },
    {
      institution: 'Harvard University',
      title: 'CS50: Introduction to Artificial Intelligence with Python',
      focus: 'AI & Machine Learning',
      accent: 'text-[#C084FC]',
      skills: ['Search Algorithms', 'Knowledge Graphs', 'Probabilistic Inference', 'Neural Networks', 'NLP'],
    },
    {
      institution: 'IBM',
      title: 'Data Science Foundations & Big Data Essentials',
      focus: 'Data Science & Big Data',
      accent: 'text-[#38BDF8]',
      skills: ['Data Science Methodology', 'Big Data Architecture', 'Hadoop & Spark', 'Data Mining'],
    },
  ];

  const focusAreas = [
    'Data Analytics & Exploration',
    'Business Intelligence & Reporting',
    'Data Engineering Fundamentals',
    'Statistical Modeling & Probability',
    'Workflow Optimization & Process Mining',
  ];

  return (
    <section
      id="education"
      className="relative scroll-mt-20 py-24 px-6 sm:px-10 bg-hero-grid border-t border-indigo-400/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-violet-600/12 blur-[150px]"
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            className="font-display font-bold tracking-[0.04em] uppercase text-gradient-matrix"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)' }}
          >
            Education &amp; Credentials
          </h2>
          <p className="mt-3 font-mono text-sm sm:text-[15px] text-slate-300">
            Academic analytics foundation paired with verified CS and AI programs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Degree Card */}
          <div className="lg:col-span-5 flex">
            <article className="card-surface rounded-2xl p-7 sm:p-8 flex flex-col justify-between w-full">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#090B1A] border border-white/10 text-[#C084FC] flex items-center justify-center">
                    <GraduationCap size={22} />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    2021 – 2024
                  </span>
                </div>

                <div className="text-xs font-mono text-[#818CF8] mb-2">
                  Undergraduate Degree
                </div>
                <h3 className="font-display text-2xl font-bold text-white leading-snug mb-3">
                  Business Process and Data Analytics
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-300 mb-6">
                  <Building2 size={15} className="text-[#C084FC]" />
                  <span>Bharathiar University · Coimbatore</span>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="text-xs font-mono text-slate-400 mb-3">
                  Core Focus Areas
                </div>
                <ul className="space-y-2.5">
                  {focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 size={14} className="text-[#34D399] shrink-0 mt-1" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          {/* Certifications List */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="card-surface rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(76,29,149,0.2)] flex-1 flex flex-col justify-between"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className={`w-10 h-10 rounded-xl bg-[#090B1A] border border-white/10 flex items-center justify-center shrink-0 ${cert.accent}`}>
                      <Award size={19} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
                        <span className={`font-medium ${cert.accent}`}>{cert.institution}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.focus}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white tracking-tight">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#090B1A] border border-white/10 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
