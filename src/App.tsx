/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroAndProof } from './components/HeroAndProof';
import { CaseStudiesAndServices } from './components/CaseStudiesAndServices';
import { CompareAndProcess } from './components/CompareAndProcess';
import { AboutTestimonialsFaqBlog } from './components/AboutTestimonialsFaqBlog';
import {
  ArticleModal,
  CaseStudyModal,
  FloatingQuickActions,
  Footer,
  InquiryModal,
} from './components/FooterAndModals';
import {
  SERVICES,
  type BlogArticle,
  type CaseStudyItem,
} from './data/weboinData';

const TAG_TO_SERVICE_INDEX: Record<string, number> = {
  SEO: 2,
  'Google Ads': 7,
  'Social Media': 5,
  Websites: 6,
  'Lead Gen': 3,
};

export default function App() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<string | undefined>(undefined);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const openInquiry = (service?: string) => {
    setInquiryService(service);
    setInquiryOpen(true);
  };

  const selectServiceByTag = (tag: string) => {
    const idx = TAG_TO_SERVICE_INDEX[tag];
    if (typeof idx === 'number') {
      setActiveServiceIndex(idx);
    }
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectServiceByName = (name: string) => {
    const lower = name.toLowerCase();
    const matchIdx = SERVICES.findIndex(
      (s) =>
        s.title.toLowerCase().includes(lower) ||
        lower.includes(s.title.toLowerCase().split(' ')[0])
    );
    if (matchIdx >= 0) {
      setActiveServiceIndex(matchIdx);
    }
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#141B2D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0D2159] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        onSelectService={setActiveServiceIndex}
        onOpenInquiry={openInquiry}
      />

      <main id="main-content">
        <HeroAndProof
          onGetStarted={() => openInquiry('Digital Marketing')}
          onSelectService={setActiveServiceIndex}
        />

        <CaseStudiesAndServices
          activeServiceIndex={activeServiceIndex}
          onSelectService={setActiveServiceIndex}
          onOpenCaseStudy={setSelectedCaseStudy}
          onOpenInquiry={openInquiry}
        />

        <CompareAndProcess onSelectServiceTag={selectServiceByTag} />

        <AboutTestimonialsFaqBlog
          onOpenInquiry={openInquiry}
          onOpenArticle={setSelectedArticle}
        />
      </main>

      <Footer onSelectServiceByName={selectServiceByName} />

      <FloatingQuickActions onOpenChat={() => openInquiry()} />

      <InquiryModal
        open={inquiryOpen}
        initialService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />

      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onStartSimilar={() => openInquiry('Lead Generation Services')}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
