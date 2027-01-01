import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

type FieldName = 'name' | 'email' | 'subject' | 'message';
type FormErrors = Partial<Record<FieldName, string>>;

interface StatusNotice {
  type: 'success' | 'error';
  title: string;
  detail: string;
}

const RECIPIENT_EMAIL = 'rajakrishnan2003@zohomail.in';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 3000;
const REQUEST_TIMEOUT_MS = 15000;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      if (trimmed.length > 100) return 'Name must be 100 characters or fewer.';
      return undefined;
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
      return undefined;
    case 'subject':
      if (!trimmed) return 'Please enter a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      if (trimmed.length > 150) return 'Subject must be 150 characters or fewer.';
      return undefined;
    case 'message':
      if (!trimmed) return 'Please write a message.';
      if (trimmed.length < 10) return 'Message must be at least 10 characters.';
      if (trimmed.length > MAX_MESSAGE_LENGTH) {
        return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
      }
      return undefined;
    default:
      return undefined;
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const fields: FieldName[] = ['name', 'email', 'subject', 'message'];

  for (const field of fields) {
    const err = validateField(field, values[field]);
    if (err) errors[field] = err;
  }
  return errors;
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{ name: string; subject: string } | null>(null);
  const [notice, setNotice] = useState<StatusNotice | null>(null);

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();

  const handleChange = (field: FieldName, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
    if (notice?.type === 'error') {
      setNotice(null);
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field]) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    // Honeypot check to silently block automated spam bots
    if (formData.honeypot.trim()) {
      setSubmittedSummary({ name: formData.name.trim() || 'Guest', subject: formData.subject.trim() });
      setSubmitted(true);
      setFormData(INITIAL_VALUES);
      return;
    }

    const validationErrors = validateAll(formData);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setNotice({
        type: 'error',
        title: 'Please fix the highlighted fields',
        detail: 'Check your name, email, subject, and message before sending.',
      });
      return;
    }

    setLoading(true);
    setNotice(null);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      let response: Response;

      if (web3FormsKey) {
        response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: payload.name,
            email: payload.email,
            subject: `[Portfolio] ${payload.subject}`,
            message: payload.message,
            from_name: 'Raja Krishnan Portfolio',
            botcheck: '',
          }),
        });
      } else {
        response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _replyto: payload.email,
            _subject: `[Portfolio] ${payload.subject}`,
            message: payload.message,
            _template: 'table',
            _captcha: 'false',
            _honey: '',
          }),
        });
      }

      let data: { success?: boolean | string; message?: string } | null = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      const isSuccess =
        response.ok &&
        data?.success !== false &&
        data?.success !== 'false';

      if (!isSuccess) {
        const serverMessage =
          data?.message?.trim() ||
          `Email service returned an unexpected response (${response.status}).`;
        throw new Error(serverMessage);
      }

      setSubmittedSummary({ name: payload.name, subject: payload.subject });
      setSubmitted(true);
      setFormData(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      setNotice({
        type: 'success',
        title: 'Message sent successfully',
        detail: `Delivered to ${RECIPIENT_EMAIL}. I usually reply within 24 hours.`,
      });
    } catch (err) {
      let detail = 'Unable to send your message right now. Please try again or email directly.';
      if (err instanceof DOMException && err.name === 'AbortError') {
        detail = 'The request timed out after 15 seconds. Please check your connection and try again.';
      } else if (err instanceof Error && err.message) {
        detail = err.message;
      }

      setNotice({
        type: 'error',
        title: 'Message could not be sent',
        detail,
      });
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedSummary(null);
    setNotice(null);
    setErrors({});
    setTouched({});
    setFormData(INITIAL_VALUES);
  };

  const mailtoFallback = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `${formData.message.trim()}\n\n— ${formData.name.trim()} (${formData.email.trim()})`
  )}`;

  const fieldClass = (field: FieldName) =>
    `w-full px-4 py-3 rounded-xl bg-[#070816] border text-white placeholder-slate-500 text-sm focus:outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
      errors[field]
        ? 'border-rose-500/80 focus:border-rose-400'
        : 'border-white/12 focus:border-[#A855F7]'
    }`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-24 px-6 sm:px-10 bg-matrix-grid border-t border-indigo-400/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-600/15 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 w-[420px] h-[420px] rounded-full bg-purple-600/12 blur-[140px]"
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2
            className="font-display font-bold tracking-[0.04em] uppercase text-gradient-matrix"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
          >
            Contact
          </h2>
          <p className="mt-3 font-mono text-sm sm:text-[15px] text-slate-300">
            Available for AI/ML Engineer roles, collaborations, and technical consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Direct Info Card */}
          <div className="lg:col-span-5">
            <div className="card-surface rounded-2xl p-7 sm:p-8">
              <div className="text-xs font-mono text-[#C084FC] mb-4">
                Open to Opportunities
              </div>
              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
                Let’s build intelligent systems together
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-7">
                Reach out about AI/ML engineering roles, multi-agent systems, RAG pipelines, or backend architecture.
              </p>

              <div className="space-y-3.5 pt-6 border-t border-white/10">
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#070816] border border-white/10 hover:border-purple-400/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#11132B] border border-white/10 text-[#C084FC] flex items-center justify-center shrink-0">
                    <Mail size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono text-slate-400">Email</div>
                    <div className="text-sm font-medium text-white truncate group-hover:text-[#E9D5FF] transition-colors">
                      {RECIPIENT_EMAIL}
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-slate-400 group-hover:text-white transition-colors" />
                </a>

                <a
                  href="tel:+917904558319"
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#070816] border border-white/10 hover:border-purple-400/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#11132B] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Phone size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono text-slate-400">Phone</div>
                    <div className="text-sm font-medium text-white tabular-nums group-hover:text-[#BAE6FD] transition-colors">
                      +91 7904558319
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-slate-400 group-hover:text-white transition-colors" />
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#070816] border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#11132B] border border-white/10 text-[#34D399] flex items-center justify-center shrink-0">
                    <MapPin size={17} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Location</div>
                    <div className="text-sm font-medium text-white">Bangalore, India</div>
                    <div className="text-xs text-slate-400">Open to remote &amp; global roles</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#070816] border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#11132B] border border-white/10 text-[#FBBF24] flex items-center justify-center shrink-0">
                    <Clock size={17} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">Response Time</div>
                    <div className="text-sm font-medium text-white">Within 24 hours</div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-7 pt-6 border-t border-white/10">
                <div className="text-xs font-mono text-slate-400 mb-3">Profiles</div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://github.com/Rajachainscript"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-glow-dark py-2.5 px-4 rounded-xl text-xs font-medium text-white flex items-center justify-center gap-2"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rajakrishnank/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-glow-dark py-2.5 px-4 rounded-xl text-xs font-medium text-white flex items-center justify-center gap-2"
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="card-surface rounded-2xl p-7 sm:p-9">
              {submitted && submittedSummary ? (
                <div className="py-10 text-center space-y-4" role="status" aria-live="polite">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#11132B] border border-emerald-400/35 text-[#34D399] flex items-center justify-center">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Message Sent</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{submittedSummary.name}</strong>. Your message regarding{' '}
                    <strong className="text-white">“{submittedSummary.subject}”</strong> has been delivered to{' '}
                    <strong className="text-[#D8B4FE]">{RECIPIENT_EMAIL}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-glow-dark mt-4 px-6 py-2.5 rounded-xl text-xs font-medium text-white cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-display text-base font-semibold text-white">
                      Send a Message
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Direct to inbox
                    </span>
                  </div>

                  {/* Inline Notification Banner */}
                  {notice && notice.type === 'error' && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-4 rounded-xl bg-rose-950/55 border border-rose-500/40 text-rose-100 flex items-start gap-3"
                    >
                      <AlertCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0 text-xs sm:text-sm">
                        <div className="font-semibold text-white">{notice.title}</div>
                        <p className="text-rose-200/90 mt-0.5 leading-relaxed">{notice.detail}</p>
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[#D8B4FE] hover:text-white underline underline-offset-2"
                        >
                          <span>Or open in your email app</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => setNotice(null)}
                        aria-label="Dismiss notification"
                        className="p-1 text-rose-300 hover:text-white rounded-lg cursor-pointer"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  {/* Hidden honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={(e) => setFormData((prev) => ({ ...prev, honeypot: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        disabled={loading}
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={fieldClass('name')}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        disabled={loading}
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={fieldClass('email')}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      disabled={loading}
                      placeholder="AI Engineer Role / Project Consultation"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={fieldClass('subject')}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                        Message *
                      </label>
                      <span className="text-[11px] font-mono tabular-nums text-slate-500">
                        {formData.message.length}/{MAX_MESSAGE_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      disabled={loading}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Share details about the role, project scope, or tech stack..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${fieldClass('message')} resize-none`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#C084FC] hover:opacity-95 text-white font-semibold text-sm tracking-tight shadow-[0_0_28px_rgba(139,92,246,0.38)] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={15} />
                        </>
                      )}
                    </button>

                    <span className="text-xs text-slate-500">
                      All fields marked * are required
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
