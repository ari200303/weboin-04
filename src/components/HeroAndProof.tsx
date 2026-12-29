import { useEffect, useState } from 'react';
import { ArrowRight, BarChart2, Users } from 'lucide-react';
import {
  CLIENT_LOGO_SETS,
  COUNTRIES_SERVED,
  CUSTOMER_STATS,
  type ClientItem,
} from '../data/weboinData';
import { useInViewReveal, usePrefersReducedMotion } from '../hooks/useScrollMotion';
import { cycleServiceIndex } from '../utils/weboinLogic';
import { ClientLogoMark, FlagIcon, PlatformIconTile } from './WeboinBrandMarks';

interface HeroAndProofProps {
  onGetStarted: () => void;
  onSelectService?: (index: number) => void;
}

interface FloatingPlatformConfig {
  platform: 'google-ads' | 'meta' | 'facebook' | 'seo' | 'instagram' | 'youtube' | 'google' | 'shopify';
  label: string;
  serviceIndex: number;
  positionClass: string;
  floatClass: string;
  enterDelay: string;
}

const LEFT_PLATFORMS: FloatingPlatformConfig[] = [
  {
    platform: 'google-ads',
    label: 'Google Ads',
    serviceIndex: 7,
    positionClass: 'top-[25%] left-12',
    floatClass: 'animate-float-slow',
    enterDelay: '120ms',
  },
  {
    platform: 'meta',
    label: 'Meta Ads',
    serviceIndex: 7,
    positionClass: 'top-[40%] left-1',
    floatClass: 'animate-float-delayed',
    enterDelay: '220ms',
  },
  {
    platform: 'facebook',
    label: 'Facebook Ads',
    serviceIndex: 5,
    positionClass: 'top-[56%] left-11',
    floatClass: 'animate-float-alt',
    enterDelay: '320ms',
  },
  {
    platform: 'seo',
    label: 'SEO Services',
    serviceIndex: 2,
    positionClass: 'top-[71%] left-24',
    floatClass: 'animate-float-slow',
    enterDelay: '400ms',
  },
];

const RIGHT_PLATFORMS: FloatingPlatformConfig[] = [
  {
    platform: 'instagram',
    label: 'Instagram Ads',
    serviceIndex: 5,
    positionClass: 'top-[24%] right-10',
    floatClass: 'animate-float-delayed',
    enterDelay: '180ms',
  },
  {
    platform: 'youtube',
    label: 'YouTube Ads',
    serviceIndex: 5,
    positionClass: 'top-[40%] right-1',
    floatClass: 'animate-float-slow',
    enterDelay: '280ms',
  },
  {
    platform: 'google',
    label: 'Google Marketing',
    serviceIndex: 0,
    positionClass: 'top-[56%] right-10',
    floatClass: 'animate-float-alt',
    enterDelay: '360ms',
  },
  {
    platform: 'shopify',
    label: 'Shopify Stores',
    serviceIndex: 1,
    positionClass: 'top-[71%] right-24',
    floatClass: 'animate-float-delayed',
    enterDelay: '440ms',
  },
];

export function HeroAndProof({ onGetStarted, onSelectService }: HeroAndProofProps) {
  const [activeClient, setActiveClient] = useState<ClientItem | null>(null);
  const [activeStatIdx, setActiveStatIdx] = useState(0);
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);
  const [proofPaused, setProofPaused] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const { ref: proofRef, inView: proofInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.14 });

  useEffect(() => {
    if (reducedMotion || proofPaused) return;
    const statTimer = window.setInterval(() => {
      setActiveStatIdx((prev) => cycleServiceIndex(prev, CUSTOMER_STATS.length, 1));
    }, 3800);
    return () => window.clearInterval(statTimer);
  }, [reducedMotion, proofPaused]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePlatformClick = (serviceIndex: number) => {
    if (onSelectService) {
      onSelectService(serviceIndex);
    }
    scrollToSection('services');
  };

  const renderFloatingTile = (item: FloatingPlatformConfig) => {
    const isHovered = hoveredPlatform === item.platform;
    return (
      <div
        key={item.platform}
        className={`absolute ${item.positionClass} animate-fade-up`}
        style={{ animationDelay: item.enterDelay }}
      >
        <div className={item.floatClass}>
          <button
            type="button"
            onClick={() => handlePlatformClick(item.serviceIndex)}
            onMouseEnter={() => setHoveredPlatform(item.platform)}
            onMouseLeave={() => setHoveredPlatform(null)}
            onFocus={() => setHoveredPlatform(item.platform)}
            onBlur={() => setHoveredPlatform(null)}
            aria-label={`Explore ${item.label}`}
            className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D2159] rounded-2xl cursor-pointer"
          >
            <div className="transition-all duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:shadow-[0_18px_38px_rgba(13,33,89,0.16)] rounded-2xl">
              <PlatformIconTile platform={item.platform} />
            </div>

            {/* Hover dark navy tooltip pill matching weboin.com */}
            <span
              role="tooltip"
              className={`pointer-events-none absolute top-full mt-2.5 z-20 whitespace-nowrap rounded-md bg-[#0D2159] px-2.5 py-1 text-[11.5px] font-semibold text-white shadow-[0_8px_20px_rgba(13,33,89,0.28)] transition-all duration-200 ease-out ${
                isHovered
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 -translate-y-1 scale-95'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-[#0D2159]"
              />
              {item.label}
            </span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="top"
        className="hero-grid-bg relative min-h-[680px] sm:min-h-[780px] lg:min-h-[850px] w-full overflow-hidden flex items-center justify-center pt-28 pb-20 px-4 sm:px-6"
      >
        {/* Left floating platform tiles (4 tiles matching reference video) */}
        <div className="hidden lg:block absolute inset-y-0 left-[3%] xl:left-[7%] w-[200px] z-20">
          {LEFT_PLATFORMS.map(renderFloatingTile)}
        </div>

        {/* Right floating platform tiles */}
        <div className="hidden lg:block absolute inset-y-0 right-[3%] xl:right-[7%] w-[200px] z-20">
          {RIGHT_PLATFORMS.map(renderFloatingTile)}
        </div>

        <div className="relative z-10 mx-auto max-w-[780px] px-2 text-center">
          <h1
            className="animate-fade-up font-display font-semibold tracking-[-0.025em] leading-[1.2] text-black [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 3.05vw, 2.65rem)', animationDelay: '60ms' }}
          >
            <span className="block">Digital Marketing Company in Chennai for</span>
            <span className="mt-1 block text-[#1E3A8A]">
              SEO, Google Ads, Social Media and Websites
            </span>
          </h1>

          <div
            className="animate-fade-up mt-7 flex flex-col items-center gap-2 text-[15px] text-[#334155]"
            style={{ animationDelay: '160ms' }}
          >
            <p className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="text-[#94A3B8]">•</span>
              <span>Trusted by 1,050+ businesses since 2013</span>
            </p>
            <p className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="text-[#94A3B8]">•</span>
              <span>Pay monthly, cancel anytime</span>
            </p>
            <p className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="text-[#94A3B8]">•</span>
              <span>Anna Salai, Chennai</span>
            </p>
          </div>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-3.5"
            style={{ animationDelay: '260ms' }}
          >
            <button
              type="button"
              onClick={onGetStarted}
              className="rounded-xl bg-[#0D2159] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_10px_25px_rgba(13,33,89,0.22)] transition-all duration-200 hover:bg-[#162B6B] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap shrink-0"
            >
              Get started
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('testimonials')}
              className="rounded-xl border border-[#CBD5E1] bg-white/85 px-7 py-3 text-[14px] font-semibold text-[#1E293B] transition-all duration-200 hover:border-[#0D2159] hover:text-[#0D2159] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap shrink-0"
            >
              See Feedback
            </button>
          </div>

          {/* Mobile/tablet platform strip */}
          <div
            className="animate-fade-up mt-10 flex lg:hidden flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '340ms' }}
          >
            {(['google-ads', 'meta', 'seo', 'instagram', 'youtube', 'shopify'] as const).map((plat) => (
              <PlatformIconTile key={plat} platform={plat} className="!h-11 !w-11" />
            ))}
          </div>
        </div>
      </section>

      {/* OUR HAPPY CUSTOMERS */}
      <section id="customers" className="px-4 sm:px-6 py-16 sm:py-24 bg-white">
        <div
          ref={proofRef}
          onMouseEnter={() => setProofPaused(true)}
          onMouseLeave={() => setProofPaused(false)}
          className={`relative mx-auto max-w-[1220px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#F4F8FF] via-[#EEF3FB] to-[#E6EEF9] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 ring-1 ring-[#DCE6F5] shadow-[0_24px_60px_rgba(13,33,89,0.06)] reveal-base ${
            proofInView ? 'reveal-visible' : ''
          }`}
        >
          {/* Decorative soft glow orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#1E3A8A]/8 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FACC15]/12 blur-3xl"
          />

          {/* Centered Header */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full bg-white/90 px-4 py-1.5 shadow-xs ring-1 ring-[#DCE6F5] backdrop-blur-xs">
              <span className="text-[12px] font-semibold text-[#334155]">Countries Served</span>
              <span className="inline-flex items-center gap-1.5">
                {COUNTRIES_SERVED.map((country) => (
                  <span key={country.code} title={country.name} className="inline-flex">
                    <FlagIcon code={country.code} />
                  </span>
                ))}
              </span>
            </div>

            <h2 className="mt-6 font-display text-3xl sm:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
              Our Happy <span className="text-[#1E3A8A]">Customers</span>
            </h2>
            <p className="mt-3 max-w-[540px] text-[15px] leading-relaxed text-[#475569]">
              Empowering ambitious brands globally with data-driven SEO, paid media, and AI growth strategies since 2013.
            </p>
          </div>

          {/* Side-by-side 3-column KPI Strip */}
          <div className="relative z-10 mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[960px] mx-auto">
            {CUSTOMER_STATS.map((stat, idx) => {
              const isHighlighted = activeStatIdx === idx;
              return (
                <button
                  key={stat.badge}
                  type="button"
                  onClick={() => setActiveStatIdx(idx)}
                  style={{ animationDelay: `${idx * 80}ms` }}
                  className={`${proofInView ? 'customer-fade' : 'opacity-0 motion-reduce:opacity-100'} group relative flex items-center gap-4 rounded-2xl px-5 py-5 text-left transition-all duration-300 cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#0D2159] text-white shadow-[0_16px_34px_rgba(13,33,89,0.26)] -translate-y-1 scale-[1.02]'
                      : 'bg-white/85 text-[#0F172A] ring-1 ring-[#DCE6F5] hover:bg-white hover:ring-[#94A8CE] hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(13,33,89,0.08)]'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-white/15 text-[#FACC15] scale-110'
                        : 'bg-[#EEF3FB] text-[#1E3A8A] group-hover:bg-[#E2EAF6] group-hover:scale-105'
                    }`}
                  >
                    {idx === 0 ? (
                      <BarChart2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Users className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-3xl sm:text-[32px] font-bold tracking-[-0.03em] tabular-nums leading-none">
                      {stat.value}
                    </div>
                    <div
                      className={`mt-1 text-[12px] font-semibold truncate ${
                        isHighlighted ? 'text-white/80' : 'text-[#475569]'
                      }`}
                    >
                      {stat.badge}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Client logo cards: one simple fade-up */}
          <div className="relative z-10 mx-auto mt-10 flex max-w-[1060px] flex-wrap justify-center gap-4">
            {CLIENT_LOGO_SETS.flat().map((client, i) => {
              const selected = activeClient?.id === client.id;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveClient(selected ? null : client)}
                  aria-label={`View highlight for ${client.name}`}
                  aria-pressed={selected}
                  style={{ animationDelay: `${i * 40}ms` }}
                  className={`${proofInView ? 'customer-fade' : 'opacity-0 motion-reduce:opacity-100'} flex h-[88px] sm:h-[96px] w-[150px] sm:w-[196px] items-center justify-center rounded-2xl bg-white px-3 transition-shadow duration-200 cursor-pointer ${
                    selected ? 'ring-2 ring-[#0D2159]' : 'ring-1 ring-[#E2EAF6] hover:ring-[#94A8CE] hover:shadow-[0_10px_22px_rgba(13,33,89,0.08)]'
                  }`}
                >
                  <ClientLogoMark id={client.id} />
                </button>
              );
            })}
          </div>

          {/* Interactive client highlight drawer */}
          {activeClient && (
            <div className="animate-customer-detail relative z-10 mt-6 mx-auto max-w-[680px] rounded-2xl bg-white px-5 py-4 text-left ring-1 ring-[#CBD8EE] shadow-[0_12px_30px_rgba(13,33,89,0.08)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-[#0D2159]">
                    {activeClient.name}
                  </span>
                  <span className="rounded-full bg-[#EEF3FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                    {activeClient.sector}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#334155]">{activeClient.highlight}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveClient(null)}
                className="self-start sm:self-center rounded-lg px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] bg-[#EEF3FB] hover:bg-[#DCE6F5] transition-colors cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>
          )}

          {/* Centered CTA */}
          <div className="relative z-10 mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('case-studies')}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0D2159] px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_26px_rgba(13,33,89,0.2)] transition-all duration-200 hover:bg-[#162B6B] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              View Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <span className="text-[12px] text-[#64748B]">
              Click any logo to view highlight
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
