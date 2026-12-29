import { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Check,
  Cpu,
  FileText,
  Layers,
  Minus,
  UserCheck,
  X,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  INDUSTRIES_ROW_1,
  INDUSTRIES_ROW_2,
  PARTNER_STATS,
  PROCESS_STEPS,
} from '../data/weboinData';
import { useCountUp, useInViewReveal } from '../hooks/useScrollMotion';
import { PartnerBadge } from './WeboinBrandMarks';

interface CompareAndProcessProps {
  onSelectServiceTag: (tag: string) => void;
}

const CRITERION_ICONS = [BarChart3, UserCheck, FileText, Layers, Cpu];

const BUSINESS_TAGS = ['SEO', 'Google Ads', 'Social Media', 'Websites', 'Lead Gen'];

function AnimatedPartnerStat({
  value,
  label,
  active,
  delayMs,
}: {
  value: string;
  label: string;
  active: boolean;
  delayMs: number;
}) {
  const counted = useCountUp(value, active, 1450);
  return (
    <div
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`px-4 reveal-base ${active ? 'reveal-visible' : ''}`}
    >
      <div className="font-display text-4xl sm:text-[52px] font-bold tracking-[-0.03em] text-white tabular-nums leading-none">
        {counted}
      </div>
      <p className="mx-auto mt-3 max-w-[260px] text-[13.5px] leading-relaxed text-blue-100/70">
        {label}
      </p>
    </div>
  );
}

export function CompareAndProcess({ onSelectServiceTag }: CompareAndProcessProps) {
  const [storyExpanded, setStoryExpanded] = useState(false);

  const { ref: compareRef, inView: compareInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.12 });
  const { ref: partnersRef, inView: partnersInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.2 });
  const { ref: processRef, inView: processInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.12 });
  const { ref: industriesRef, inView: industriesInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.15 });

  return (
    <>
      {/* HOW WE COMPARE */}
      <section className="bg-white py-20 sm:py-24 px-4 sm:px-6">
        <div ref={compareRef} className="mx-auto max-w-[1160px]">
          <div className={`text-center reveal-base ${compareInView ? 'reveal-visible' : ''}`}>
            <span className="inline-block rounded-full border border-[#DCE5F5] px-4 py-1 text-[12px] font-semibold text-[#1E3A8A]">
              Why Weboin
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-[44px] font-bold tracking-[-0.025em] text-[#0F172A]">
              How We <span className="text-[#1E3A8A]">Compare</span>
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#64748B]">
              The same budget, three ways to spend it.
            </p>
          </div>

          <div
            role="region"
            aria-label="Weboin vs other agencies comparison table"
            style={{ transitionDelay: '120ms' }}
            className={`mt-12 overflow-x-auto px-2 pt-3 pb-8 reveal-base ${
              compareInView ? 'reveal-visible' : ''
            }`}
          >
            <div className="min-w-[820px] grid grid-cols-[200px_1.22fr_1fr_1fr] items-stretch">
              {/* Left Criterion Header */}
              <div className="h-[68px]" />
              {/* Elevated Weboin Column Header */}
              <div className="rounded-t-[24px] bg-gradient-to-b from-[#11245E] to-[#0D1E50] px-6 pt-6 pb-5 flex items-center justify-between gap-2 shadow-[0_24px_50px_rgba(13,33,89,0.22)]">
                <h3 className="font-display text-[19px] font-bold text-white">Weboin</h3>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-blue-100">
                  Recommended
                </span>
              </div>
              <div className="flex items-end px-6 pb-5 border-b border-[#EEF2F9]">
                <h3 className="font-display text-[16px] font-semibold text-[#334155]">
                  A Typical Agency
                </h3>
              </div>
              <div className="flex items-end px-6 pb-5 border-b border-[#EEF2F9]">
                <h3 className="font-display text-[16px] font-semibold text-[#334155]">
                  In-House Hire
                </h3>
              </div>

              {COMPARISON_ROWS.map((row, idx) => {
                const Icon = CRITERION_ICONS[idx] ?? Briefcase;
                const isLast = idx === COMPARISON_ROWS.length - 1;
                return (
                  <div key={row.criterion} className="group contents">
                    {/* Criterion label */}
                    <div
                      className={`flex items-center gap-3.5 px-4 py-5 transition-colors group-hover:bg-[#F5F8FD] ${
                        !isLast ? 'border-b border-[#EEF2F9]' : ''
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D2159] text-white transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[14px] font-semibold text-[#0F172A]">
                        {row.criterion}
                      </span>
                    </div>

                    {/* Weboin cell */}
                    <div
                      className={`bg-gradient-to-b from-[#0D1E50] to-[#0B1842] px-6 py-5 flex items-center gap-3 text-white shadow-[0_24px_45px_rgba(13,33,89,0.2)] transition-colors group-hover:from-[#132968] group-hover:to-[#102259] ${
                        isLast ? 'rounded-b-[24px] pb-7' : 'border-b border-white/10'
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#052E16]">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span className="text-[13.5px] font-medium text-blue-50">
                        {row.weboin}
                      </span>
                    </div>

                    {/* Typical Agency cell */}
                    <div
                      className={`px-6 py-5 flex items-center gap-3 bg-[#FAFBFD] transition-colors group-hover:bg-[#F2F5FA] ${
                        !isLast ? 'border-b border-[#EEF2F9]' : ''
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                        <X className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="text-[13.5px] text-[#475569]">{row.typicalAgency}</span>
                    </div>

                    {/* In-House cell */}
                    <div
                      className={`px-6 py-5 flex items-center gap-3 bg-[#FAFBFD] transition-colors group-hover:bg-[#F2F5FA] ${
                        !isLast ? 'border-b border-[#EEF2F9]' : ''
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                        <Minus className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="text-[13.5px] text-[#475569]">{row.inHouse}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFIED PARTNERS BANNER with count-up numbers */}
      <section className="px-4 sm:px-6 pb-16 sm:pb-24 bg-white">
        <div
          ref={partnersRef}
          className={`mx-auto max-w-[1220px] rounded-[28px] bg-gradient-to-br from-[#0F2156] via-[#132966] to-[#0B1740] px-6 py-14 sm:px-14 sm:py-16 text-center text-white shadow-[0_24px_60px_rgba(13,33,89,0.2)] reveal-base ${
            partnersInView ? 'reveal-visible' : ''
          }`}
        >
          <span className="inline-block rounded-full border border-white/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200">
            Our Partners
          </span>
          <h2 className="mx-auto mt-5 max-w-[700px] font-display text-3xl sm:text-[42px] font-bold leading-[1.15] tracking-[-0.025em] [text-wrap:balance]">
            Certified on the Platforms{' '}
            <span className="text-[#6B8EF7]">We Manage</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 sm:divide-x divide-white/12">
            {PARTNER_STATS.map((stat, idx) => (
              <AnimatedPartnerStat
                key={stat.value}
                value={stat.value}
                label={stat.label}
                active={partnersInView}
                delayMs={idx * 100}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <PartnerBadge partner="google" />
            <PartnerBadge partner="meta" />
            <PartnerBadge partner="shopify" />
          </div>
        </div>
      </section>

      {/* LET'S GROW YOUR BUSINESS TOGETHER */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
        <div
          ref={processRef}
          className={`grow-block mx-auto max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start ${processInView ? 'is-in' : ''}`}
        >
          {/* Left story column */}
          <div className="grow-left lg:col-span-6">
            <span className="inline-block rounded-full border border-[#DCE5F5] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#334155]">
              Hello, Business Owners!
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
              Let&apos;s Grow Your Business{' '}
              <span className="text-[#1E3A8A]">Together</span>
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.68] text-[#475569]">
              <p>
                These days, when people need something, they search on Google, check social media,
                read reviews, and then decide who to contact. Your customers do the same.
              </p>
              <p>
                If your business isn&apos;t showing up online, you&apos;re missing customers who are
                already looking for what you offer.
              </p>
              <p className="font-semibold text-[#0F172A]">That&apos;s where Weboin comes in.</p>
              <p>
                We&apos;re a digital marketing agency based in Chennai, helping businesses grow
                through SEO, Google Ads, social media, websites, lead generation, and more. Whether
                you&apos;re a local shop, a startup, or an established company, we&apos;ll help the
                right customers find you.
              </p>
              <div className={`faq-panel ${storyExpanded ? 'open' : ''}`}>
                <div className="faq-panel-inner">
                  <p className="pt-1">
                    Every campaign starts with your business goals, not a rigid template. We pair
                    transparent monthly pricing with live reporting, dedicated specialists, and direct
                    account ownership so you always know how your investment turns into real enquiries.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStoryExpanded(!storyExpanded)}
                className="inline-flex items-center text-[14px] font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                {storyExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {BUSINESS_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectServiceTag(tag)}
                  className="rounded-xl border border-[#DCE5F5] bg-[#F6F9FF] px-4 py-2 text-[13px] font-semibold text-[#0D2159] transition-all duration-200 hover:bg-[#0D2159] hover:text-white hover:-translate-y-0.5 cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right 4-step journey with sequential scroll reveal */}
          <div className="lg:col-span-6 relative">
            <div
              className={`hidden sm:block absolute left-[22px] top-8 bottom-8 border-l border-dashed border-[#CBD5E1] origin-top transition-transform duration-1000 ease-out ${
                processInView ? 'scale-y-100' : 'scale-y-0'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-8">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  style={{ animationDelay: `${200 + idx * 180}ms` }}
                  className="grow-step relative flex items-start gap-5"
                >
                  <div
                    style={{ animationDelay: `${400 + idx * 180}ms` }}
                    className="grow-number relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D2159] font-mono text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(13,33,89,0.2)] tabular-nums">
                    {step.number}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="font-display text-[19px] font-bold text-[#0D2159]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#475569] max-w-[460px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL INDUSTRIES MARQUEE */}
      <section className="bg-[#F8FAFE] py-20 overflow-hidden">
        <div
          ref={industriesRef}
          className={`mx-auto max-w-[820px] px-4 sm:px-6 text-center reveal-base ${
            industriesInView ? 'reveal-visible' : ''
          }`}
        >
          <h2 className="font-display text-3xl sm:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F172A] [text-wrap:balance]">
            Digital Marketing for Every Industry{' '}
            <span className="text-[#1E3A8A]">Across the Globe</span>
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
            We offer goal-oriented digital marketing solutions customized for each industry, helping
            businesses grow and succeed internationally.
          </p>
        </div>

        <div className="marquee-container marquee-fade-x mt-12 space-y-4">
          {/* Track 1 */}
          <div className="overflow-hidden py-1">
            <div className="marquee-track-left gap-4">
              {[...INDUSTRIES_ROW_1, ...INDUSTRIES_ROW_1].map((ind, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="mx-2 rounded-2xl bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#1E293B] shadow-[0_4px_16px_rgba(13,33,89,0.04)] ring-1 ring-[#E4ECFA] whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 hover:ring-[#94A8CE]"
                >
                  {ind}
                </div>
              ))}
            </div>
          </div>

          {/* Track 2 */}
          <div className="overflow-hidden py-1">
            <div className="marquee-track-right gap-4">
              {[...INDUSTRIES_ROW_2, ...INDUSTRIES_ROW_2].map((ind, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="mx-2 rounded-2xl bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#1E293B] shadow-[0_4px_16px_rgba(13,33,89,0.04)] ring-1 ring-[#E4ECFA] whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 hover:ring-[#94A8CE]"
                >
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
