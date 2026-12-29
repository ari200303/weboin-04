import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  CASE_STUDIES,
  SERVICES,
  type CaseStudyItem,
} from '../data/weboinData';
import { useInViewReveal, usePrefersReducedMotion } from '../hooks/useScrollMotion';
import { cycleServiceIndex, getDialWindow } from '../utils/weboinLogic';
import { ClientLogoMark } from './WeboinBrandMarks';

interface CaseStudiesAndServicesProps {
  activeServiceIndex: number;
  onSelectService: (index: number) => void;
  onOpenCaseStudy: (study: CaseStudyItem) => void;
  onOpenInquiry: (preselectedService?: string) => void;
}

function CaseStudyMiniChart({ study, drawn }: { study: CaseStudyItem; drawn: boolean }) {
  if (study.chartType === 'line') {
    return (
      <div className="relative h-[138px] w-full pt-4">
        <div
          className={`absolute right-0 top-1 rounded-md bg-[#0D2159] px-2 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums transition-all duration-500 delay-500 ${
            drawn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          {study.chartBadge}
        </div>
        <svg viewBox="0 0 280 110" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="maxGoldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D2159" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0D2159" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M0 95 L42 89 L84 82 L126 70 L168 62 L210 40 L252 31 L276 22 L276 108 L0 108 Z"
            fill="url(#maxGoldFill)"
            className={`chart-area-fill ${drawn ? 'drawn' : ''}`}
          />
          <path
            d="M0 95 L42 89 L84 82 L126 70 L168 62 L210 40 L252 31 L276 22"
            fill="none"
            stroke="#0D2159"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`chart-line-path ${drawn ? 'drawn' : ''}`}
          />
          <circle
            cx="276"
            cy="22"
            r="4.5"
            fill="#0D2159"
            className={`chart-dot ${drawn ? 'drawn' : ''}`}
          />
        </svg>
      </div>
    );
  }

  if (study.chartType === 'bar') {
    const heights = [22, 31, 42, 54, 65, 76, 92];
    return (
      <div className="relative h-[138px] w-full pt-4 flex items-end gap-2.5">
        <div
          className={`absolute right-0 top-1 rounded-md bg-[#0D2159] px-2 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums transition-all duration-500 delay-500 ${
            drawn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          {study.chartBadge}
        </div>
        {heights.map((h, i) => (
          <div
            key={i}
            style={{
              height: `${h}%`,
              transitionDelay: `${140 + i * 75}ms`,
            }}
            className={`chart-bar-item flex-1 rounded-t-md ${drawn ? 'drawn' : ''} ${
              i === heights.length - 1 ? 'bg-[#0D2159]' : 'bg-[#CBD5E1]/75'
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative h-[138px] w-full pt-4">
      <div
        className={`absolute right-0 top-1 rounded-md bg-[#0D2159] px-2 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums transition-all duration-500 delay-500 ${
          drawn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        {study.chartBadge}
      </div>
      <svg viewBox="0 0 280 110" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="nithyaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D2159" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0D2159" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M0 98 H34 V89 H68 V79 H102 V69 H136 V59 H170 V49 H204 V39 H238 V29 H276 V108 H0 Z"
          fill="url(#nithyaFill)"
          className={`chart-area-fill ${drawn ? 'drawn' : ''}`}
        />
        <path
          d="M0 98 H34 V89 H68 V79 H102 V69 H136 V59 H170 V49 H204 V39 H238 V29 H276"
          fill="none"
          stroke="#0D2159"
          strokeWidth="2.8"
          strokeLinejoin="round"
          className={`chart-line-path ${drawn ? 'drawn' : ''}`}
        />
        <circle
          cx="276"
          cy="29"
          r="4.5"
          fill="#0D2159"
          className={`chart-dot ${drawn ? 'drawn' : ''}`}
        />
      </svg>
    </div>
  );
}

interface CaseStudy3DCardProps {
  study: CaseStudyItem;
  idx: number;
  inView: boolean;
  reducedMotion: boolean;
  onOpenCaseStudy: (study: CaseStudyItem) => void;
}

function CaseStudy3DCard({
  study,
  idx,
  inView,
  reducedMotion,
  onOpenCaseStudy,
}: CaseStudy3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 14;
    const rx = (0.5 - y) * 12;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div
      style={{
        perspective: '1100px',
        transitionDelay: `${idx * 110}ms`,
      }}
      className={`reveal-base ${inView ? 'reveal-visible' : ''}`}
    >
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transformStyle: 'preserve-3d',
          transition: tilt.hovered
            ? 'transform 120ms ease-out, box-shadow 260ms ease-out'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms ease-out',
          boxShadow: tilt.hovered
            ? '0 32px 64px -12px rgba(13, 33, 89, 0.24), 0 12px 0 -6px #E2EAF7, 0 22px 0 -12px #D2DCF0'
            : '0 14px 36px -8px rgba(13, 33, 89, 0.1), 0 8px 0 -4px #E6EDF8',
        }}
        className="relative flex h-full flex-col justify-between rounded-[26px] bg-gradient-to-br from-white via-[#FFFFFF] to-[#F3F7FE] p-6 sm:p-7 ring-1 ring-[#DCE6F7]"
      >
        {/* Dynamic specular 3D glare overlay */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.75), transparent 60%)`,
            opacity: tilt.hovered ? 1 : 0,
            transition: 'opacity 220ms ease',
            transform: 'translateZ(2px)',
          }}
          className="pointer-events-none absolute inset-0 rounded-[26px]"
        />

        <div style={{ transformStyle: 'preserve-3d' }}>
          {/* Logo & timeframe popped slightly in Z */}
          <div
            style={{ transform: 'translateZ(20px)' }}
            className="flex items-center justify-between gap-3"
          >
            <div className="scale-90 origin-left rounded-xl bg-white px-2.5 py-1.5 shadow-[0_6px_16px_rgba(13,33,89,0.08)] ring-1 ring-[#E8EEF9]">
              <ClientLogoMark
                id={
                  study.id === 'max-gold'
                    ? 'maxgold'
                    : study.id === 'zero-watts'
                    ? 'zerowatts'
                    : 'nithya'
                }
              />
            </div>
            <span className="rounded-full bg-[#EEF3FB] px-3 py-1 text-[11.5px] font-semibold text-[#334155] ring-1 ring-[#DCE6F5] whitespace-nowrap">
              {study.timeframe}
            </span>
          </div>

          {/* Primary metric floating higher on the Z axis */}
          <div style={{ transform: 'translateZ(34px)' }} className="mt-7">
            <h3 className="font-display text-4xl sm:text-[44px] font-bold tracking-[-0.03em] text-[#0D2159] tabular-nums leading-none drop-shadow-[0_6px_14px_rgba(13,33,89,0.14)]">
              {study.metric}
            </h3>
            <p className="mt-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
              {study.metricLabel}
            </p>
          </div>

          {/* Recessed 3D chart stage */}
          <div
            style={{ transform: 'translateZ(18px)' }}
            className="mt-4 rounded-2xl bg-[#F4F8FF]/90 px-3 pt-1 pb-2 ring-1 ring-[#E2EAF7] shadow-[inset_0_2px_10px_rgba(13,33,89,0.05)]"
          >
            <CaseStudyMiniChart study={study} drawn={inView} />
          </div>
        </div>

        {/* Summary footer popped forward */}
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="mt-5 border-t border-[#E6EDF8] pt-5"
        >
          <h3 className="font-display text-[17px] font-bold text-[#0F172A]">
            {study.client}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
            {study.summaryLine} — {study.excerpt.slice(0, 74)}...{' '}
            <button
              type="button"
              onClick={() => onOpenCaseStudy(study)}
              className="font-semibold text-[#0D2159] hover:underline cursor-pointer whitespace-nowrap"
            >
              Read more →
            </button>
          </p>
        </div>
      </article>
    </div>
  );
}

export function CaseStudiesAndServices({
  activeServiceIndex,
  onSelectService,
  onOpenCaseStudy,
  onOpenInquiry,
}: CaseStudiesAndServicesProps) {
  const [dialPaused, setDialPaused] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const { ref: casesRef, inView: casesInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.14 });
  const { ref: servicesRef, inView: servicesInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.12 });

  // Gentle auto-rotation along the orbital arc (matches reference recording)
  useEffect(() => {
    if (reducedMotion || dialPaused || !servicesInView || showAllServices) return;
    const timer = window.setInterval(() => {
      onSelectService(cycleServiceIndex(activeServiceIndex, SERVICES.length, 1));
    }, 3400);
    return () => window.clearInterval(timer);
  }, [activeServiceIndex, dialPaused, onSelectService, reducedMotion, servicesInView, showAllServices]);

  const activeService = SERVICES[activeServiceIndex] ?? SERVICES[0];
  // 3 visible orbital pills matching the sweeping arc in the recording (-1 below, 0 active, +1 above)
  const orbitItems = getDialWindow(SERVICES, activeServiceIndex, 1);
  // Display +1 on top, 0 centered, -1 on bottom so rotation feels natural clockwise
  const orderedOrbit = [orbitItems[2], orbitItems[1], orbitItems[0]].filter(Boolean);

  return (
    <>
      {/* CASE STUDIES */}
      <section id="case-studies" className="bg-[#F8FAFE] py-20 sm:py-24 px-4 sm:px-6">
        <div ref={casesRef} className="mx-auto max-w-[1220px]">
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 reveal-base ${
              casesInView ? 'reveal-visible' : ''
            }`}
          >
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                Case Studies
              </p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
                Where Strategy Meets
                <span className="block text-[#1E3A8A]">Results</span>
              </h2>
              <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#475569]">
                A closer look at how we approached three real projects, and what changed because of it.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenCaseStudy(CASE_STUDIES[0])}
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#0D2159] px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#162B6B] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              View all work
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {CASE_STUDIES.map((study, idx) => (
              <CaseStudy3DCard
                key={study.id}
                study={study}
                idx={idx}
                inView={casesInView}
                reducedMotion={reducedMotion}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES DARK NAVY ORBITAL DIAL (inset rounded card matching recording) */}
      <section id="services" className="bg-white py-10 sm:py-14 px-3 sm:px-6">
        <div
          ref={servicesRef}
          onMouseEnter={() => setDialPaused(true)}
          onMouseLeave={() => setDialPaused(false)}
          className={`relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0F2052] via-[#132864] to-[#0C183E] px-6 py-16 sm:px-12 sm:py-20 lg:px-16 text-white shadow-[0_24px_60px_rgba(13,33,89,0.22)] reveal-base ${
            servicesInView ? 'reveal-visible' : ''
          }`}
        >
          {/* Subtle sweeping orbital ring behind dial */}
          <svg
            viewBox="0 0 800 600"
            className="pointer-events-none absolute right-[-140px] top-1/2 hidden lg:block h-[760px] w-[760px] -translate-y-1/2 opacity-20"
            aria-hidden="true"
          >
            <circle cx="520" cy="300" r="245" stroke="#93C5FD" strokeWidth="1" fill="none" />
            <circle cx="520" cy="300" r="340" stroke="#93C5FD" strokeWidth="0.7" fill="none" />
            <circle cx="520" cy="300" r="145" stroke="#93C5FD" strokeWidth="0.7" fill="none" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[420px]">
            {/* Left active service spotlight */}
            <div className="lg:col-span-6">
              <p className="inline-block rounded-full border border-white/25 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100">
                Scaling Brands
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-[48px] font-bold tracking-[-0.025em] text-white leading-none">
                Services
              </h2>

              <div key={activeService.id} className="mt-6 animate-service-in">
                <h3 className="font-display text-2xl sm:text-[34px] font-bold text-white leading-tight">
                  {activeService.title}
                </h3>
                <p className="mt-3 max-w-[440px] text-[15.5px] leading-relaxed text-blue-100/80">
                  {activeService.description}
                </p>

                {/* Tool tiles matching crisp white rounded squares */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {activeService.tools.map((tool, i) => (
                    <div
                      key={tool.label}
                      title={tool.label}
                      style={{ animationDelay: `${i * 45}ms` }}
                      className="animate-card-swap flex h-13 w-13 items-center justify-center rounded-xl bg-white shadow-[0_8px_22px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:-translate-y-1"
                    >
                      <span
                        className="font-display text-sm font-extrabold"
                        style={{ color: tool.color }}
                      >
                        {tool.short}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(activeService.title)}
                  className="rounded-xl bg-[#FACC15] px-7 py-3.5 text-[14px] font-bold text-[#0D1B44] shadow-[0_0_32px_rgba(250,204,21,0.42)] transition-all duration-200 hover:bg-[#FDE047] hover:shadow-[0_0_40px_rgba(250,204,21,0.55)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore service
                </button>
                <button
                  type="button"
                  onClick={() => setShowAllServices((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-white/90 hover:text-[#FACC15] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showAllServices ? 'Hide all services' : 'All services'}
                  <ArrowRight className={`h-4 w-4 transition-transform ${showAllServices ? 'rotate-90' : ''}`} />
                </button>
              </div>
            </div>

            {/* Right sweeping orbital arc dial */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center">
              <div className="relative w-full max-w-[440px]">
                {/* Up/Down quick stepper tucked cleanly */}
                <div className="mb-4 flex items-center justify-end gap-2 lg:mb-2 lg:absolute lg:-top-10 lg:right-0">
                  <button
                    type="button"
                    onClick={() => onSelectService(cycleServiceIndex(activeServiceIndex, SERVICES.length, -1))}
                    aria-label="Previous service"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-blue-100/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService(cycleServiceIndex(activeServiceIndex, SERVICES.length, 1))}
                    aria-label="Next service"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-blue-100/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>

                {/* Sweeping 3-item orbital arc */}
                <div className="relative flex flex-col items-center lg:items-end gap-12 sm:gap-16 py-6">
                  {orderedOrbit.map(({ item, index, offset }) => {
                    const isActive = offset === 0;
                    const curveOffset =
                      offset === 0
                        ? 'lg:-translate-x-16'
                        : 'lg:translate-x-2 opacity-60 hover:opacity-100';
                    return (
                      <button
                        key={`${activeServiceIndex}-${item.id}`}
                        type="button"
                        onClick={() => onSelectService(index)}
                        aria-pressed={isActive}
                        className={`animate-service-in flex items-center gap-2.5 rounded-full px-5 py-2.5 text-left transition-all duration-500 ease-out cursor-pointer ${curveOffset} ${
                          isActive
                            ? 'bg-[#FACC15] text-[#0B1740] font-bold shadow-[0_0_38px_rgba(250,204,21,0.45)] scale-[1.05]'
                            : 'border border-white/15 bg-white/[0.04] text-blue-100/75 hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11.5px] tabular-nums ${
                            isActive ? 'text-[#0B1740]/70 font-semibold' : 'text-blue-300/55'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="text-[14px] whitespace-nowrap">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Expandable All Services quick-jump grid (hidden by default so initial view matches recording) */}
          <div className={`faq-panel ${showAllServices ? 'open' : ''}`}>
            <div className="faq-panel-inner">
              <div className="mt-10 border-t border-white/12 pt-6 flex flex-wrap gap-2.5">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onSelectService(idx)}
                    aria-pressed={idx === activeServiceIndex}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      idx === activeServiceIndex
                        ? 'bg-[#FACC15] text-[#0B1740] shadow-[0_0_18px_rgba(250,204,21,0.3)]'
                        : 'bg-white/[0.07] text-blue-100/85 hover:bg-white/[0.15]'
                    }`}
                  >
                    <span className="font-mono opacity-70 mr-1.5 tabular-nums">{svc.number}</span>
                    {svc.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
