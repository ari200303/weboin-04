import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_USEFUL_LINKS,
  SERVICES,
  type BlogArticle,
  type CaseStudyItem,
} from '../data/weboinData';
import { validateInquiryForm, validateNewsletterEmail } from '../utils/weboinLogic';
import { WeboinLogo } from './WeboinBrandMarks';

interface FooterProps {
  onSelectServiceByName: (name: string) => void;
}

export function Footer({ onSelectServiceByName }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subError, setSubError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(email);
    if (!res.valid) {
      setSubError(res.error ?? 'Please enter a valid email.');
      setSubscribed(false);
      return;
    }
    setSubError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="bg-white px-3 sm:px-6 pt-6 pb-4">
      <div
        className="mx-auto max-w-[1360px] rounded-[28px] px-6 py-14 sm:px-12 lg:px-16 text-white overflow-hidden relative"
        style={{
          background: 'linear-gradient(125deg, #1F3870 0%, #0F204D 52%, #0A1121 100%)',
        }}
      >
        {/* Subtle giant background WEBOIN typography matching reference recording */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-[-24px] left-1/2 -translate-x-1/2 font-display font-extrabold tracking-[0.06em] text-white/[0.045] leading-none whitespace-nowrap"
          style={{ fontSize: 'clamp(7rem, 22vw, 18rem)' }}
        >
          WEBOIN
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Brand + Newsletter + Contact */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Weboin Home"
              className="inline-flex"
            >
              <WeboinLogo inverted className="h-7" />
            </a>

            <p className="mt-5 max-w-[380px] text-[14.5px] leading-relaxed text-blue-100/80">
              <strong className="text-white">Let&apos;s Talk.</strong> We are more than just a
              digital marketing agency – we&apos;re your strategic partners in navigating the
              ever-evolving digital landscape.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-[400px]" noValidate>
              <div className="flex items-center gap-2 rounded-full bg-white/10 p-1.5 pl-4 ring-1 ring-white/15 focus-within:ring-[#FACC15] transition-shadow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subError) setSubError(null);
                  }}
                  placeholder="Your Email"
                  aria-label="Your Email"
                  className="w-full bg-transparent py-2 text-[14px] text-white placeholder:text-blue-200/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white px-5 py-2 text-[13px] font-bold text-[#0D2159] transition-all duration-200 hover:bg-[#FACC15] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Submit
                </button>
              </div>
              {subError && (
                <p className="mt-2 text-xs text-rose-300" role="alert">
                  {subError}
                </p>
              )}
              {subscribed && (
                <p className="mt-2 text-xs text-emerald-300 inline-flex items-center gap-1.5" role="status">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Subscribed! We&apos;ll share our latest marketing insights.
                </p>
              )}
              <p className="mt-2 text-[12px] text-blue-200/60">
                By subscribing, you agree to our Privacy Policy. No spam ever.
              </p>
            </form>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13.5px]">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-blue-200/70">
                  Connect with us
                </h3>
                <div className="mt-2 space-y-1.5">
                  <a href="tel:+919403891477" className="flex items-center gap-2 text-white transition-colors hover:text-[#FACC15]">
                    <Phone className="h-3.5 w-3.5 text-blue-300" />
                    +91 9403891477
                  </a>
                  <a href="mailto:sales@weboin.com" className="flex items-center gap-2 text-white transition-colors hover:text-[#FACC15]">
                    <Mail className="h-3.5 w-3.5 text-blue-300" />
                    sales@weboin.com
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-blue-200/70">
                  For Jobs
                </h3>
                <div className="mt-2 space-y-1.5">
                  <a href="tel:+918062177457" className="flex items-center gap-2 text-white transition-colors hover:text-[#FACC15]">
                    <Phone className="h-3.5 w-3.5 text-blue-300" />
                    +91 8062177457
                  </a>
                  <a href="mailto:hr.weboin@gmail.com" className="flex items-center gap-2 text-white transition-colors hover:text-[#FACC15]">
                    <Mail className="h-3.5 w-3.5 text-blue-300" />
                    hr.weboin@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 text-[13.5px]">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-blue-200/70">
                Reach out
              </h3>
              <p className="mt-1.5 flex items-start gap-2 text-blue-100/85">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-blue-300" />
                766, 1st floor, Shakti Towers, Anna Salai, Chennai - 600 002.
              </p>
            </div>

            {/* Circular social icons matching video */}
            <div className="mt-7 flex items-center gap-3">
              {[
                { label: 'Facebook', href: 'https://www.facebook.com/weboin', glyph: 'f' },
                { label: 'Instagram', href: 'https://www.instagram.com/weboin', glyph: 'IG' },
                { label: 'YouTube', href: 'https://www.youtube.com/@weboin1890', glyph: '▶' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/weboin', glyph: 'in' },
                { label: 'X', href: 'https://x.com/weboin', glyph: '𝕏' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 text-[12px] font-bold text-white transition-all duration-200 hover:bg-white hover:text-[#0D2159] hover:-translate-y-0.5"
                >
                  {social.glyph}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-4 lg:pl-8">
            <h3 className="font-display text-[16px] font-bold text-white">Useful Links</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-blue-100/80">
              {FOOTER_USEFUL_LINKS.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceByName(label)}
                    className="hover:text-[#FACC15] transition-colors cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[16px] font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-blue-100/80">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-[#FACC15] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 mt-12 border-t border-white/12 pt-6 text-center text-[13px] text-blue-200/75">
          <p>Copyright © 2026 Weboin Technologies Private Limited</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingQuickActions({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5">
      <a
        href="tel:+919403891477"
        aria-label="Call Weboin"
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D2159] text-white shadow-[0_10px_24px_rgba(13,33,89,0.28)] transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" />
      </a>
      <button
        type="button"
        onClick={onOpenChat}
        aria-label="Request quick consultation"
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#16A34A] shadow-[0_10px_24px_rgba(13,33,89,0.16)] ring-1 ring-[#E2EBF8] transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5 fill-[#16A34A]/15" />
      </button>
    </div>
  );
}

export function InquiryModal({
  open,
  initialService,
  onClose,
}: {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (open) {
      setService(initialService || SERVICES[0].title);
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialService]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateInquiryForm({ name, email, phone, service, message });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1121]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] rounded-[26px] bg-white p-6 sm:p-8 shadow-[0_30px_80px_rgba(10,17,33,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
              Free Consultation
            </p>
            <h2 id="inquiry-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
              Get Started with Weboin
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl bg-[#EEF3FB] p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#0D2159]">
              Enquiry Received
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Thank you, {name}. Our Chennai team will reach out regarding{' '}
              <span className="font-semibold text-[#0F172A]">{service}</span> at {email}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-xl bg-[#0D2159] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="inq-name" className="block text-xs font-semibold text-[#334155]">
                Full Name *
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D2159] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inq-email" className="block text-xs font-semibold text-[#334155]">
                  Work Email *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D2159] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#334155]">
                  Phone Number
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D2159] focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="inq-service" className="block text-xs font-semibold text-[#334155]">
                Service Interested In *
              </label>
              <select
                id="inq-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D2159] focus:outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="AI-Powered Digital Marketing">AI-Powered Digital Marketing</option>
              </select>
              {errors.service && <p className="mt-1 text-xs text-rose-600">{errors.service}</p>}
            </div>

            <div>
              <label htmlFor="inq-msg" className="block text-xs font-semibold text-[#334155]">
                Business Goals (optional)
              </label>
              <textarea
                id="inq-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your website, timeline, or lead target..."
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D2159] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D2159] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162B6B] cursor-pointer"
            >
              Request Free Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function CaseStudyModal({
  study,
  onClose,
  onStartSimilar,
}: {
  study: CaseStudyItem | null;
  onClose: () => void;
  onStartSimilar: () => void;
}) {
  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1121]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] rounded-[26px] bg-white p-6 sm:p-8 shadow-[0_30px_80px_rgba(10,17,33,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
              Case Study · {study.timeframe}
            </p>
            <h2 id="case-study-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
              {study.client}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-[#EEF3FB] px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="font-display text-4xl font-bold text-[#0D2159] tabular-nums">
              {study.metric}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
              {study.metricLabel}
            </p>
          </div>
          <p className="text-right text-xs font-medium text-[#334155] max-w-[200px]">
            {study.summaryLine}
          </p>
        </div>

        <div className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-[#334155]">
          {study.fullStory.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-5 border-t border-[#EEF2F9] pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
            Deliverables
          </p>
          <p className="mt-1.5 text-sm text-[#0F172A]">{study.deliverables.join(' · ')}</p>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartSimilar();
            }}
            className="rounded-xl bg-[#0D2159] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162B6B] cursor-pointer"
          >
            Get Similar Results
          </button>
        </div>
      </div>
    </div>
  );
}

export function ArticleModal({
  article,
  onClose,
}: {
  article: BlogArticle | null;
  onClose: () => void;
}) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1121]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[600px] overflow-hidden rounded-[26px] bg-white shadow-[0_30px_80px_rgba(10,17,33,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full bg-[#0D2159]">
          <img
            src={article.image}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#0F172A] shadow-sm cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <div className="text-xs font-medium text-[#64748B]">
            {article.category} · {article.readTime} read
          </div>
          <h2 id="article-modal-title" className="mt-2 font-display text-2xl font-bold text-[#0F172A] leading-snug">
            {article.title}
          </h2>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#475569]">
            {article.body.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#0D2159] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
