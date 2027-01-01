import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const DemoModal: React.FC<ModalProps> = ({ isOpen, onClose, title }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [time, setTime] = useState('10:00 AM');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03030D]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#0D0F21] border border-indigo-400/25 text-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#11132B] border border-emerald-400/30 text-[#34D399] flex items-center justify-center">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="font-display text-xl font-semibold">Request Received</h3>
            <p className="text-sm text-slate-300 max-w-sm mx-auto">
              Thank you, {name || 'there'}. I will follow up at {email || 'your email'} to confirm your {time} slot.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn-glow-dark mt-4 px-6 py-2.5 rounded-xl text-white font-medium text-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="text-xs font-mono text-[#C084FC] mb-2">{title}</div>
            <h2 className="font-display text-2xl font-bold tracking-tight">Schedule a Discussion</h2>
            <p className="text-xs text-slate-400 mt-1 mb-6">
              Connect directly with Raja Krishnan regarding AI engineering roles or architecture reviews.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070816] border border-white/12 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#A855F7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Work Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070816] border border-white/12 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#A855F7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070816] border border-white/12 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Preferred Time</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070816] border border-white/12 text-white text-sm focus:outline-none focus:border-[#A855F7]"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#C084FC] hover:opacity-95 text-white font-semibold text-sm transition-opacity shadow-[0_0_24px_rgba(139,92,246,0.3)] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Confirm Request</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export const DetailModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  type: 'projects' | 'satisfaction' | 'explore' | null;
}> = ({ isOpen, onClose, type }) => {
  if (!isOpen || !type) return null;

  const contentMap = {
    projects: {
      tag: 'Portfolio',
      title: '10+ Completed Deployments',
      description:
        'Production-grade AI systems and autonomous applications deployed across marketing automation, career platforms, and enterprise document intelligence.',
      stats: [
        { label: 'Core Focus', val: 'LLM & RAG' },
        { label: 'API Stack', val: 'FastAPI' },
        { label: 'Client Reach', val: 'UK / Global' },
      ],
    },
    satisfaction: {
      tag: 'Engineering Quality',
      title: 'Reliable Production Delivery',
      description:
        'Focused on structured outputs, explicit human-in-the-loop approvals, and predictable backend latency across deployed AI pipelines.',
      stats: [
        { label: 'RAG Latency', val: '180ms' },
        { label: 'Support Speedup', val: '30%' },
        { label: 'Architecture', val: 'Async' },
      ],
    },
    explore: {
      tag: 'Engineering Approach',
      title: 'Practical Applied AI',
      description:
        'Designing dependable AI applications backed by grounded retrieval, clean APIs, and measurable business outcomes.',
      stats: [
        { label: 'Agents', val: 'LangGraph' },
        { label: 'Vectors', val: 'ChromaDB' },
        { label: 'Deploy', val: 'Docker' },
      ],
    },
  };

  const item = contentMap[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03030D]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#0D0F21] border border-indigo-400/25 text-white shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="text-xs font-mono text-[#C084FC] mb-2">{item.tag}</div>
        <h2 className="font-display text-2xl font-bold tracking-tight mb-3">{item.title}</h2>
        <p className="text-sm text-slate-300 leading-relaxed mb-6">{item.description}</p>

        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#070816] border border-white/10 mb-6 text-center">
          {item.stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-lg font-bold text-white">{s.val}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="btn-glow-dark w-full py-2.5 rounded-xl text-white font-medium text-sm cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
