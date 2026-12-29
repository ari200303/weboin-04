import { useState } from 'react';
import { ArrowRight, Clock, Plus, Quote } from 'lucide-react';
import {
  ABOUT_CARDS,
  BLOG_ARTICLES,
  FAQS,
  TESTIMONIALS,
  type BlogArticle,
} from '../data/weboinData';
import { useInViewReveal } from '../hooks/useScrollMotion';

interface AboutTestimonialsFaqBlogProps {
  onOpenInquiry: (preselectedService?: string) => void;
  onOpenArticle: (article: BlogArticle) => void;
}

export function AboutTestimonialsFaqBlog({
  onOpenInquiry,
  onOpenArticle,
}: AboutTestimonialsFaqBlogProps) {
  const [expandedAboutIntro, setExpandedAboutIntro] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const { ref: aboutRef, inView: aboutInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.08 });
  const { ref: faqRef, inView: faqInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.12 });
  const { ref: blogRef, inView: blogInView } = useInViewReveal<HTMLDivElement>({ threshold: 0.12 });

  const toggleCard = (num: string) => {
    setExpandedCards((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const col1 = TESTIMONIALS.filter((t) => t.column === 1);
  const col2 = TESTIMONIALS.filter((t) => t.column === 2);
  const col3 = TESTIMONIALS.filter((t) => t.column === 3);

  return (
    <>
      {/* ABOUT WEBOIN with sticky layered card stack */}
      <section id="about" className="bg-white py-20 sm:py-24 px-4 sm:px-6">
        <div
          ref={aboutRef}
          className="mx-auto max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Sticky Left Column */}
          <div className={`lg:col-span-5 lg:sticky lg:top-28 reveal-base ${aboutInView ? 'reveal-visible' : ''}`}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
              About Weboin
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
              Best Digital Marketing Agency in{' '}
              <span className="text-[#1E3A8A]">Chennai</span>
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#475569]">
              With years of experience and a track record of serving over 1,050 clients, we are
              proud to be recognized as one of the trusted digital marketing agencies in Chennai. At
              Weboin, we offer a comprehensive range of digital solutions, including SEO, paid
              advertising, social media management, web development, and AI-guided optimization.
            </p>
            <div className={`faq-panel ${expandedAboutIntro ? 'open' : ''}`}>
              <div className="faq-panel-inner">
                <p className="pt-3 text-[15px] leading-[1.68] text-[#475569]">
                  Founded in 2013 and headquartered at Shakti Towers, Anna Salai, our team works with
                  local businesses, fast-growing startups, and enterprise brands across India, the UK,
                  US, UAE, and Singapore.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpandedAboutIntro(!expandedAboutIntro)}
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D2159] hover:underline cursor-pointer"
            >
              {expandedAboutIntro ? 'Show Less' : 'Read More'}
              <ArrowRight className={`h-3.5 w-3.5 transition-transform ${expandedAboutIntro ? 'rotate-90' : ''}`} />
            </button>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenInquiry('AI-Powered Digital Marketing')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D2159] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(13,33,89,0.2)] transition-all duration-200 hover:bg-[#162B6B] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                Start AI Marketing
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right sticky-stacked cards 01 - 06 */}
          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[#EEF2F9] lg:pl-10">
            {ABOUT_CARDS.map((card, idx) => {
              const isOpen = !!expandedCards[card.number];
              return (
                <article
                  key={card.number}
                  style={{ top: `${96 + idx * 14}px` }}
                  className="lg:sticky rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(13,33,89,0.06)] ring-1 ring-[#E5ECFA] transition-shadow duration-300 hover:shadow-[0_20px_46px_rgba(13,33,89,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#0F172A] tabular-nums leading-none">
                      {card.number}
                    </span>
                    <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.08em]">
                      <span className="text-[#64748B]">{card.category}</span>
                      <span className="rounded-md border border-[#DCE5F5] px-2 py-0.5 text-[#1E3A8A]">
                        {card.tag}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-[20px] font-bold text-[#0F172A]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                    {card.description}
                  </p>
                  <div className={`faq-panel ${isOpen ? 'open' : ''}`}>
                    <div className="faq-panel-inner">
                      <p className="pt-3 text-[14.5px] leading-relaxed text-[#334155]">
                        {card.fullDetail}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EEF2F9] pt-4 text-[13px]">
                    <button
                      type="button"
                      onClick={() => toggleCard(card.number)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0D2159] hover:underline cursor-pointer"
                    >
                      {isOpen ? 'Show Less' : 'Read More'}
                      <ArrowRight className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
                    </button>
                    <span className="text-[#94A3B8] tabular-nums">
                      Step {parseInt(card.number, 10)} of {ABOUT_CARDS.length}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS DARK NAVY SECTION — continuous vertical scrolling masonry */}
      <section
        id="testimonials"
        className="overflow-hidden bg-gradient-to-br from-[#0B1740] via-[#10235B] to-[#0A1436] py-20 sm:py-24 px-4 sm:px-6 text-white"
      >
        <div className="mx-auto max-w-[1260px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl sm:text-[48px] font-bold uppercase leading-[1.06] tracking-[-0.02em] text-white">
              What People Are Saying
            </h2>
            <p className="mt-5 max-w-[300px] text-[15.5px] leading-relaxed text-blue-100/75">
              Discover why businesses trust us to deliver exceptional digital marketing results.
            </p>
          </div>

          {/* Desktop 3-column infinite vertical marquee */}
          <div className="lg:col-span-8 hidden md:grid grid-cols-3 gap-4 sm:gap-5 h-[580px] overflow-hidden testimonial-marquee-wrap testimonial-fade-y">
            {/* Column 1 — scrolls up */}
            <div className="overflow-hidden">
              <div className="testimonial-track-up gap-4 sm:gap-5">
                {[...col1, ...col1, ...col1, ...col1].map((item, idx) => (
                  <TestimonialCard key={`c1-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>
            {/* Column 2 — scrolls down */}
            <div className="overflow-hidden">
              <div className="testimonial-track-down gap-4 sm:gap-5">
                {[...col2, ...col2].map((item, idx) => (
                  <TestimonialCard key={`c2-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>
            {/* Column 3 — scrolls up slowly */}
            <div className="overflow-hidden">
              <div className="testimonial-track-up-slow gap-4 sm:gap-5">
                {[...col3, ...col3, ...col3, ...col3].map((item, idx) => (
                  <TestimonialCard key={`c3-${item.id}-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile static stack for effortless touch scrolling */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {TESTIMONIALS.slice(0, 6).map((item) => (
              <TestimonialCard key={`m-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS with smooth accordion transition */}
      <section id="faqs" className="bg-white py-20 sm:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#0D2159]/30 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D2159]">
              FAQ
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-[42px] font-bold tracking-[-0.025em] text-[#0F172A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div
            ref={faqRef}
            className={`faq-split mt-12 grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start ${faqInView ? 'is-in' : ''}`}
          >
            {[0, 1].map((column) => (
              <div key={column} className="faq-column space-y-3.5">
            {FAQS.map((faq, idx) => {
              if ((idx < Math.ceil(FAQS.length / 2) ? 0 : 1) !== column) return null;
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  style={{ animationDelay: `${(idx % Math.ceil(FAQS.length / 2)) * 90}ms` }}
                  className={`faq-card rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#0D2159] text-white shadow-[0_16px_40px_rgba(13,33,89,0.22)]'
                      : 'bg-[#F8FAFD] text-[#0F172A] ring-1 ring-[#E8EFFA] hover:ring-[#CBD8EE]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-[15.5px] font-semibold leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-blue-100' : 'rotate-0 text-[#475569]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    role="region"
                    aria-label={faq.question}
                    className={`faq-panel ${isOpen ? 'open' : ''}`}
                  >
                    <div className="faq-panel-inner">
                      <p className="px-6 pb-6 pt-0 text-[14.5px] leading-[1.68] text-blue-100/90">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG ARTICLES */}
      <section id="blogs" className="bg-[#F8FAFE] py-20 sm:py-24 px-4 sm:px-6">
        <div ref={blogRef} className="mx-auto max-w-[1240px]">
          <div className={`text-center reveal-base ${blogInView ? 'reveal-visible' : ''}`}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1E3A8A]">
              Our Blog
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] font-bold tracking-[-0.025em] text-[#0F172A]">
              Read our latest articles
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B]">Featured Blog</p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_ARTICLES.map((article, idx) => (
              <article
                key={article.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`reveal-base ${
                  blogInView ? 'reveal-visible' : ''
                } group flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_10px_30px_rgba(13,33,89,0.05)] ring-1 ring-[#E4ECFA] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_42px_rgba(13,33,89,0.1)]`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0D2159] to-[#1E3A8A]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1121]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/95 drop-shadow">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[12px] text-[#64748B]">
                    <span>Latest Article</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[16px] font-bold leading-snug text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569] line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0D2159] hover:underline cursor-pointer"
                    >
                      Read more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onOpenArticle(BLOG_ARTICLES[0])}
              className="rounded-xl bg-[#0D2159] px-7 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#162B6B] hover:-translate-y-0.5 cursor-pointer"
            >
              View More
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function TestimonialCard({ item }: { item: (typeof TESTIMONIALS)[number] }) {
  return (
    <article className="mb-4 sm:mb-5 rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10 transition-colors duration-200 hover:bg-white/[0.11] hover:ring-white/25">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.04em] text-white">
            {item.name}
          </h3>
          <p className="mt-0.5 text-[12px] text-blue-200/75">{item.role}</p>
          <p className="text-[12px] text-blue-300/60">{item.company}</p>
        </div>
        <Quote className="h-5 w-5 shrink-0 text-white/20" aria-hidden="true" />
      </div>
      <p className="mt-4 text-[13.5px] leading-[1.65] text-blue-50/85">
        &ldquo;{item.quote}&rdquo;
      </p>
    </article>
  );
}
