export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  highlight: string;
  accentColor: string;
  secondaryColor?: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  timeframe: string;
  metric: string;
  metricLabel: string;
  chartBadge: string;
  summaryLine: string;
  excerpt: string;
  fullStory: string[];
  deliverables: string[];
  chartType: 'line' | 'bar' | 'step';
  accentColor: string;
  logoText: string;
  logoSubtext?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  tools: Array<{ label: string; color: string; short: string }>;
}

export interface ComparisonRow {
  criterion: string;
  weboin: string;
  typicalAgency: string;
  inHouse: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface AboutCardItem {
  number: string;
  category: string;
  tag: string;
  title: string;
  description: string;
  fullDetail: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  column: 1 | 2 | 3;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  body: string[];
}

export const COUNTRIES_SERVED = [
  { code: 'IN', name: 'India' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SG', name: 'Singapore' },
];

export const CLIENT_LOGOS: ClientItem[] = [
  {
    id: 'maxgold',
    name: 'MAX GOLD',
    sector: 'Gold & Jewellery',
    highlight: '+300% revenue growth with 42M+ monthly reach and 14k+ leads in 6 months.',
    accentColor: '#B91C1C',
    secondaryColor: '#D97706',
  },
  {
    id: 'raymond',
    name: 'Raymond',
    sector: 'Apparel & Retail',
    highlight: 'Regional performance campaigns and retail footfall growth across Chennai outlets.',
    accentColor: '#DC2626',
  },
  {
    id: 'nithya',
    name: 'Nithya Amirtham',
    sector: 'Food & Restaurants',
    highlight: '1.4M+ online sales generated and 4.8M+ reach with first-page Google rankings.',
    accentColor: '#991B1B',
    secondaryColor: '#B45309',
  },
  {
    id: 'zerowatts',
    name: 'ZERO WATTS',
    sector: 'Photography & Creative',
    highlight: '+325% revenue increase with 2.5M+ reach and 5k+ wedding enquiries in 6 months.',
    accentColor: '#CA8A04',
  },
  {
    id: 'housing',
    name: 'HOUSING.COM',
    sector: 'Real Estate',
    highlight: 'High-intent search and paid acquisition support for South India property listings.',
    accentColor: '#5B21B6',
    secondaryColor: '#EAB308',
  },
  {
    id: 'imageking',
    name: 'IMAGE KING',
    sector: 'Industrial & Print',
    highlight: 'Custom website architecture and ongoing B2B SEO visibility.',
    accentColor: '#0F172A',
    secondaryColor: '#DC2626',
  },
  {
    id: 'british',
    name: 'BRITISH UNIVERSITY',
    sector: 'Higher Education',
    highlight: 'Multi-channel lead generation campaigns driving qualified student enquiries.',
    accentColor: '#1E3A8A',
    secondaryColor: '#64748B',
  },
  {
    id: 'phifer',
    name: 'PHIFER',
    sector: 'Manufacturing & Home',
    highlight: 'Dealer enquiry generation and digital brand awareness across India.',
    accentColor: '#0369A1',
  },
  {
    id: 'pistahouse',
    name: 'Pista House',
    sector: 'Food & FMCG',
    highlight: 'Festive campaign surges, local search discovery, and online ordering promotions.',
    accentColor: '#15803D',
    secondaryColor: '#166534',
  },
];

export const CLIENT_LOGO_SET_2: ClientItem[] = [
  {
    id: 'cello',
    name: 'cello',
    sector: 'Consumer & Homeware',
    highlight: 'National digital awareness and retail conversion support across key festive quarters.',
    accentColor: '#E11D48',
  },
  {
    id: 'casagrand',
    name: 'CASAGRAND',
    sector: 'Real Estate',
    highlight: 'Targeted search and performance campaigns driving qualified site-visit enquiries.',
    accentColor: '#F59E0B',
  },
  {
    id: 'belford',
    name: 'BELFORD ENGLAND',
    sector: 'Lifestyle & Apparel',
    highlight: 'Brand positioning and e-commerce growth campaigns across digital channels.',
    accentColor: '#7C2D12',
  },
  {
    id: 'asiakitchen',
    name: 'ASIA KITCHEN',
    sector: 'Food & Hospitality',
    highlight: 'Hyper-local social campaigns boosting weekend dining reservations and discovery.',
    accentColor: '#B91C1C',
  },
  {
    id: 'acko',
    name: 'ACKO',
    sector: 'Insurance & FinTech',
    highlight: 'Regional digital reach and high-intent customer acquisition campaigns.',
    accentColor: '#5B21B6',
    secondaryColor: '#16A34A',
  },
  {
    id: 'aarzoo',
    name: 'AARZOO',
    sector: 'Hospitality & Retail',
    highlight: 'Local search visibility and social storytelling tailored for urban audiences.',
    accentColor: '#DC2626',
  },
  {
    id: 'iitmadras',
    name: 'IIT Madras',
    sector: 'Education & Research',
    highlight: 'Program outreach and digital promotion campaigns reaching prospective learners.',
    accentColor: '#7F1D1D',
    secondaryColor: '#B45309',
  },
  {
    id: 'invibe',
    name: 'INVIBE INTERIORS',
    sector: 'Interior Design',
    highlight: 'Lead-generation funnels connecting homeowners with residential design consultations.',
    accentColor: '#78350F',
  },
  {
    id: 'jvp',
    name: 'JVP',
    sector: 'Real Estate & Housing',
    highlight: 'Property launch campaigns generating consistent calls and site-visit bookings.',
    accentColor: '#C026D3',
    secondaryColor: '#F59E0B',
  },
];

export const CLIENT_LOGO_SETS: ClientItem[][] = [CLIENT_LOGOS, CLIENT_LOGO_SET_2];

export const CUSTOMER_STATS = [
  {
    badge: 'Average Client ROI',
    value: '4.5x',
    description: 'Delivering an average 4.5x return on investment through performance campaigns.',
  },
  {
    badge: 'Businesses Helped',
    value: '1,050+',
    description: 'Empowering 1,050+ brands globally with data-driven AI growth since 2013.',
  },
  {
    badge: 'Retention Rate',
    value: '92%',
    description: 'Long-term monthly partnerships built on transparent reporting and real leads.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'max-gold',
    client: 'Max Gold',
    timeframe: 'Within 6 months',
    metric: '+300%',
    metricLabel: 'Increase in revenue',
    chartBadge: '+300%',
    summaryLine: '42M+ monthly reach · 14k+ leads in 6 months',
    excerpt: 'Max Gold has grown with Weboin since 2017 through a long-running full-funnel campaign across search, Meta Ads, and local SEO.',
    fullStory: [
      'Max Gold has partnered with Weboin since 2017 to turn online search intent and regional social reach into steady branch walk-ins and direct phone enquiries.',
      'We combined high-intent Google Search ads, hyper-local Google Business Profile optimization across key Tamil Nadu pin codes, and Tamil/English creative testing on Meta platforms.',
      'Within six months of the campaign revamp, monthly reach crossed 42 million, qualified inbound enquiries exceeded 14,000, and branch-attributed revenue rose by 300%.',
    ],
    deliverables: ['Google Ads & Local Search', 'Meta Lead Campaigns', 'Regional Video Creatives', 'Google Maps SEO'],
    chartType: 'line',
    accentColor: '#B91C1C',
    logoText: 'MAX GOLD',
  },
  {
    id: 'zero-watts',
    client: 'Zero Watts Photography',
    timeframe: 'Within 6 months',
    metric: '+325%',
    metricLabel: 'Increase in revenue',
    chartBadge: '+325%',
    summaryLine: '2.5M+ reach · 5k+ leads in 6 months',
    excerpt: 'For Zerowatts Photography, Weboin ran performance marketing across Instagram, Facebook, and Google Search to fill peak wedding seasons.',
    fullStory: [
      'Zero Watts Photography needed predictable, high-quality wedding and event booking enquiries without relying solely on word-of-mouth referrals.',
      'We restructured their paid social funnel around showcase reels, instant lead qualification forms, and retargeting sequences tailored to couples planning 3–9 months ahead.',
      'The result was 2.5M+ targeted reach, more than 5,000 qualified leads in six months, and a 325% jump in booked revenue.',
    ],
    deliverables: ['Instagram & Facebook Ads', 'Creative Funnel Strategy', 'Conversion Landing Pages', 'Lead Retargeting'],
    chartType: 'bar',
    accentColor: '#D97706',
    logoText: 'ZEROWATTS',
    logoSubtext: 'PHOTOGRAPHY',
  },
  {
    id: 'nithya-amirtham',
    client: 'Nithya Amirtham',
    timeframe: 'Within 6 months',
    metric: '1.4M+',
    metricLabel: 'Online Sales Generated',
    chartBadge: '1.4M+',
    summaryLine: '4.8M+ reach, first-page Google rankings',
    excerpt: 'Nithya Amirtham, a well-known vegetarian restaurant and sweets brand, scaled online orders and festive hampers across Chennai.',
    fullStory: [
      'Nithya Amirtham wanted to extend the trust of its physical restaurants and sweet stalls into a thriving direct-to-consumer online channel.',
      'We paired technical and local SEO with festive Meta Ads campaigns, shopping feed optimization, and fast mobile checkout improvements focused on repeat gifting buyers.',
      'Over six months, campaigns reached 4.8M+ local shoppers, captured first-page Google rankings on core dining and sweets keywords, and generated 1.4M+ in online sales.',
    ],
    deliverables: ['E-Commerce Optimization', 'Local & Technical SEO', 'Festive Meta Campaigns', 'Social Content'],
    chartType: 'step',
    accentColor: '#991B1B',
    logoText: 'Nithya Amirtham',
    logoSubtext: 'Sweets & Restaurant',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    number: '01',
    title: 'Digital Marketing',
    description: 'Elevate your online presence with expert digital marketing strategies tailored to your brand.',
    highlights: ['Full-funnel strategy', 'Monthly live dashboard', 'Dedicated account manager'],
    tools: [
      { label: 'Google Ads', short: 'G', color: '#2563EB' },
      { label: 'Meta Business', short: 'M', color: '#0284C7' },
      { label: 'Google Analytics', short: 'GA', color: '#F59E0B' },
      { label: 'Ahrefs', short: 'Ah', color: '#1D4ED8' },
    ],
  },
  {
    id: 'ecommerce-website',
    number: '02',
    title: 'E-commerce Website',
    description: 'Launch high-converting Shopify and custom online stores engineered for mobile shoppers and fast checkout.',
    highlights: ['Shopify & custom builds', 'Payment & shipping setup', 'Conversion rate tuning'],
    tools: [
      { label: 'Shopify', short: 'S', color: '#16A34A' },
      { label: 'WooCommerce', short: 'W', color: '#7C3AED' },
      { label: 'Razorpay', short: 'R', color: '#2563EB' },
      { label: 'Stripe', short: 'St', color: '#4F46E5' },
    ],
  },
  {
    id: 'seo',
    number: '03',
    title: 'Search Engine Optimization',
    description: 'Climb Google search and Maps rankings steadily with technical audits, helpful content, and clean local citations.',
    highlights: ['Technical & on-page SEO', 'Google Maps ranking', 'Authority link building'],
    tools: [
      { label: 'Search Console', short: 'SC', color: '#2563EB' },
      { label: 'Ahrefs', short: 'Ah', color: '#0EA5E9' },
      { label: 'Semrush', short: 'Sr', color: '#EA580C' },
      { label: 'Screaming Frog', short: 'SF', color: '#15803D' },
    ],
  },
  {
    id: 'lead-generation',
    number: '04',
    title: 'Lead Generation Services',
    description: 'Build a predictable pipeline of qualified calls, WhatsApp messages, and form enquiries every single month.',
    highlights: ['High-intent funnels', 'Instant lead qualification', 'CRM & WhatsApp routing'],
    tools: [
      { label: 'Google Ads', short: 'G', color: '#2563EB' },
      { label: 'Meta Ads', short: 'M', color: '#1D4ED8' },
      { label: 'HubSpot', short: 'H', color: '#F97316' },
      { label: 'WhatsApp', short: 'WA', color: '#16A34A' },
    ],
  },
  {
    id: 'mobile-app-promotions',
    number: '05',
    title: 'Mobile App Promotions',
    description: 'Drive real app installs, onboarding activations, and lower cost-per-install across Android and iOS stores.',
    highlights: ['App Store Optimization', 'UAC install campaigns', 'Retention analytics'],
    tools: [
      { label: 'Firebase', short: 'Fb', color: '#F59E0B' },
      { label: 'Google Play', short: 'GP', color: '#16A34A' },
      { label: 'App Store', short: 'AS', color: '#0284C7' },
      { label: 'Adjust', short: 'Aj', color: '#0F172A' },
    ],
  },
  {
    id: 'social-media-marketing',
    number: '06',
    title: 'Social Media Marketing',
    description: 'Stay active and credible across Instagram, Facebook, and LinkedIn with scroll-stopping reels and brand storytelling.',
    highlights: ['Content calendars', 'Reels & graphic production', 'Community engagement'],
    tools: [
      { label: 'Instagram', short: 'IG', color: '#E11D48' },
      { label: 'Facebook', short: 'FB', color: '#1D4ED8' },
      { label: 'LinkedIn', short: 'in', color: '#0A66C2' },
      { label: 'YouTube', short: 'YT', color: '#DC2626' },
    ],
  },
  {
    id: 'website-development',
    number: '07',
    title: 'Website Development',
    description: 'Fast, mobile-first, search-ready websites designed around your brand and built to turn visitors into enquiries.',
    highlights: ['Responsive UI/UX', 'Core Web Vitals tuned', 'SEO-ready architecture'],
    tools: [
      { label: 'React', short: 'Re', color: '#0EA5E9' },
      { label: 'Next.js', short: 'Nx', color: '#0F172A' },
      { label: 'WordPress', short: 'WP', color: '#1D4ED8' },
      { label: 'Figma', short: 'Fg', color: '#7C3AED' },
    ],
  },
  {
    id: 'paid-ads-ppc',
    number: '08',
    title: 'Paid Ads & PPC',
    description: 'Show up first when ready-to-buy customers search, with weekly keyword, bid, and creative optimization.',
    highlights: ['Google Search & Display', 'Meta conversion ads', 'ROAS & CPL reporting'],
    tools: [
      { label: 'Google Ads', short: 'G', color: '#2563EB' },
      { label: 'Meta Ads', short: 'M', color: '#0284C7' },
      { label: 'Looker Studio', short: 'LS', color: '#4F46E5' },
      { label: 'Tag Manager', short: 'TM', color: '#0EA5E9' },
    ],
  },
  {
    id: 'personal-branding',
    number: '09',
    title: 'Personal Branding',
    description: 'Position founders, doctors, and executives as trusted industry voices through LinkedIn, video, and press presence.',
    highlights: ['Executive positioning', 'LinkedIn ghostwriting', 'Short-form video scripts'],
    tools: [
      { label: 'LinkedIn', short: 'in', color: '#0A66C2' },
      { label: 'Instagram', short: 'IG', color: '#E11D48' },
      { label: 'YouTube', short: 'YT', color: '#DC2626' },
      { label: 'X', short: 'X', color: '#0F172A' },
    ],
  },
  {
    id: 'influencer-marketing',
    number: '10',
    title: 'Influencer Marketing',
    description: 'Pair your brand with vetted regional creators who earn genuine trust and measurable conversions.',
    highlights: ['Creator shortlisting', 'Campaign coordination', 'Trackable attribution'],
    tools: [
      { label: 'Instagram', short: 'IG', color: '#E11D48' },
      { label: 'YouTube', short: 'YT', color: '#DC2626' },
      { label: 'UTM Tracker', short: 'UT', color: '#0F172A' },
      { label: 'Analytics', short: 'GA', color: '#F59E0B' },
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Reporting',
    weboin: 'A live dashboard, updated monthly',
    typicalAgency: 'A PDF, once a quarter',
    inHouse: 'Depends on the person',
  },
  {
    criterion: 'Point of Contact',
    weboin: 'One dedicated account manager',
    typicalAgency: 'A shared support inbox',
    inHouse: 'A single employee',
  },
  {
    criterion: 'Contract',
    weboin: 'Pay monthly, cancel anytime',
    typicalAgency: 'Locked in for 6–12 months',
    inHouse: 'Bound by a notice period',
  },
  {
    criterion: 'Skills Covered',
    weboin: 'SEO, ads, social, web and design, together',
    typicalAgency: 'Usually one or two channels',
    inHouse: 'One area of expertise',
  },
  {
    criterion: 'AI Tooling',
    weboin: 'Included as standard',
    typicalAgency: 'Typically an added cost',
    inHouse: 'Rarely available',
  },
];

export const PARTNER_STATS = [
  {
    value: '13+',
    label: 'Years running Google Ads campaigns, generating consistent leads for clients',
  },
  {
    value: '60%',
    label: 'Average increase in client sales through Meta Ads campaigns',
  },
  {
    value: '27+',
    label: 'E-commerce stores built and launched',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Search on Google',
    description:
      'Most customers start by searching for exactly what you offer. If your business doesn’t show up, they find someone who does.',
  },
  {
    number: '02',
    title: 'Check Social Media',
    description:
      'Before reaching out, people check your social profiles to see if you’re active, credible and worth their time.',
  },
  {
    number: '03',
    title: 'Read Reviews',
    description:
      'Ratings and reviews often influence their final decision. A few honest reviews can tip the scale in your favour.',
  },
  {
    number: '04',
    title: 'Contact Your Business',
    description:
      "Once customers trust your business, they're more likely to call, send a message, or submit an enquiry.",
  },
];

export const INDUSTRIES_ROW_1 = [
  'Real Estate',
  'Food & Restaurants',
  'Jewellery',
  'Fashion & Apparel',
  'Education',
  'Healthcare',
  'Insurance',
  'Fitness',
  'IT & Software Solutions',
  'Accounting and Finance',
];

export const INDUSTRIES_ROW_2 = [
  'Travel & Tourism',
  'FMCG & Consumer Brands',
  'Entertainment & Media',
  'Photography & Creative Services',
  'Home Decor & Interior Design',
  'Construction & Infrastructure',
  'E-commerce & Retail',
  'Lifestyle Brands',
];

export const ABOUT_CARDS: AboutCardItem[] = [
  {
    number: '01',
    category: 'TECHNOLOGY',
    tag: 'BUILT IN-HOUSE',
    title: 'Digital Marketing',
    description:
      'As a digital marketing agency in Chennai, we plan every channel around one goal: more of the right customers choosing your business. We study your customers, competitors and numbers, then combine search, ads, social media and content into one strategy.',
    fullDetail:
      'You get a clear plan, regular reports and a team that shows exactly what each rupee delivers — connecting search, paid campaigns, social storytelling, and conversion optimization under one roof.',
  },
  {
    number: '02',
    category: 'OPTIMIZATION',
    tag: 'DATA DRIVEN',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Our SEO services help your business get found by people already searching for what you sell. We fix technical issues, create useful content and earn quality links, so your Google rankings and organic traffic grow steadily.',
    fullDetail:
      'Working with a digital marketing company in Chennai that understands both local and national search means your visibility keeps building without paying for every click.',
  },
  {
    number: '03',
    category: 'GROWTH',
    tag: 'REAL RESULTS',
    title: 'Pay-Per-Click (PPC) Advertising',
    description:
      'Appear at the top of Google and social feeds when buyers are ready to act. Our team manages your pay-per-click campaigns closely, testing keywords, audiences and ads every week, so your cost per lead falls while lead quality rises.',
    fullDetail:
      'It is the fastest way to start getting enquiries, and it works well alongside SEO as part of a wider growth plan.',
  },
  {
    number: '04',
    category: 'TECHNOLOGY',
    tag: 'BUILT IN-HOUSE',
    title: 'Social Media Marketing',
    description:
      'Show up consistently where your customers spend their time. We plan your content, manage your profiles and run targeted campaigns on Instagram, Facebook and LinkedIn. Every post has a purpose, whether awareness, engagement, or enquiries.',
    fullDetail:
      'As a digital marketing agency in Chennai, we keep your brand voice consistent across every platform and tie every creative calendar to measurable engagement.',
  },
  {
    number: '05',
    category: 'OPTIMIZATION',
    tag: 'DATA DRIVEN',
    title: 'Website Development',
    description:
      'Your website should do the selling. We build fast, mobile-friendly, search-ready websites designed around your brand, with clear next steps that turn visitors into calls, bookings and orders.',
    fullDetail:
      'Our developers work alongside our marketing specialists, so your site is built to rank and convert from day one.',
  },
  {
    number: '06',
    category: 'GROWTH',
    tag: 'REAL RESULTS',
    title: 'AI-Powered Digital Marketing',
    description:
      'Our in-house AI studies data from years of client campaigns to find better audiences, flag wasted spend early and sharpen targeting over time. Our strategists then use those insights to shape your ads, content and budget.',
    fullDetail:
      'It is a practical, data-led approach that helps clients get more from every campaign, rather than a buzzword added to a service list.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'image-king',
    name: 'IMAGE KING',
    role: 'Client Partner',
    company: 'Image King',
    quote:
      'The team has consistently been cooperative and implemented our ideas into our website. Any time something could not be done, they proactively suggested smarter alternatives.',
    column: 1,
  },
  {
    id: 'g-rethiga',
    name: 'G RETHIGA',
    role: 'Brand & Marketing Director',
    company: 'Nithya Amirtham',
    quote:
      'Our company has recently decided to have Weboin on board with us in our journey in increasing brand recognition and sales. So far, the customer support and campaign delivery have been great.',
    column: 1,
  },
  {
    id: 'sirppy',
    name: 'SIRPPY',
    role: 'Founder',
    company: 'Sirppy Fashion',
    quote:
      'Started a brand new E-Commerce Fashion business a few months ago and after partnering with Weboin for store launch and Meta Ads, our orders scaled steadily week after week.',
    column: 2,
  },
  {
    id: 'janani-jaya',
    name: 'JANANI JAYA',
    role: 'Digital Business Manager',
    company: 'Housing.com',
    quote:
      'Weboin team has been superior to any company that I have worked with prior. Every member of their staff is extremely professional and always responsive to any request.',
    column: 2,
  },
  {
    id: 'zerowatts-review',
    name: 'ZERO WATTS',
    role: 'Creative Director',
    company: 'Zerowatts Photography',
    quote:
      'Started working with Weboin marketing earlier this year. They make amazing media for my company. Their marketing technique is on point and affordable. I’m happy with the enquiries.',
    column: 3,
  },
  {
    id: 'ramya-ramachandran',
    name: 'RAMYA RAMACHANDRAN',
    role: 'Media & Business Development Head',
    company: 'Lyca Production',
    quote:
      'I have known Saravanan and the team for 10 years, and have repeatedly seen him deliver amazing results with both Digital Marketing and website design. His prices are very fair if you want real growth.',
    column: 3,
  },
  {
    id: 'esha-karthika',
    name: 'ESHA KARTHIKA R S',
    role: 'Founder',
    company: "Pymoda's",
    quote:
      "Started a brand new E-Commerce Fashion business a few months ago and after interviewing numerous digital marketing companies, I decided to give Weboin a chance — our orders scaled steadily.",
    column: 2,
  },
  {
    id: 'sandhiya-karnan',
    name: 'SANDHIYA KARNAN',
    role: 'Marketing Director',
    company: 'JVP Housing',
    quote:
      'Consistent lead flow, sharp creative execution, and clear monthly reporting that makes every rupee easy to track across our residential launches.',
    column: 1,
  },
  {
    id: 'phifer-director',
    name: 'PHIFER INDIA',
    role: 'Director',
    company: 'Phifer',
    quote:
      'Weboin definitely has a solid team of strategists. I have worked with multiple team members across multiple services and accounts, and they have proven time and again that they deliver.',
    column: 2,
  },
  {
    id: 'mohammed-yakoob',
    name: 'MOHAMMED YAKOOB',
    role: 'E-Commerce & Growth Manager',
    company: 'Retail Partner',
    quote:
      'Fast turnarounds, practical recommendations, and campaigns focused on measurable enquiries rather than vanity impressions.',
    column: 2,
  },
  {
    id: 'jayasri-k',
    name: 'JAYASRI K',
    role: 'Brand Manager',
    company: 'Chennai Client',
    quote:
      'Working with Weboin felt like adding an experienced in-house growth team without the overhead. Communication is always quick and transparent.',
    column: 3,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How much does digital marketing cost in Chennai with Weboin?',
    answer:
      'Our services start at these prices: social media management from ₹40,000, Meta Ads from ₹50,000, Google Ads from ₹50,000, and SEO from ₹60,000. Website development starts from ₹70,000, and e-commerce websites from ₹1,00,000. Ad spend is paid directly to Google or Meta, and GST is extra. Your final quote depends on your goals, the platforms involved, and the scope of work, and we’ll share it after a free consultation.',
  },
  {
    question: 'How soon will I see results?',
    answer:
      'Paid ads like Google Ads and Meta Ads can start bringing enquiries within the first couple of weeks once campaigns go live. SEO and local Google Maps rankings compound over time — most businesses see meaningful movement in 3 to 6 months.',
  },
  {
    question: 'Is there a minimum contract?',
    answer:
      "No. Our plans are billed monthly, and you can cancel anytime, so you're never locked in. That said, we recommend running SEO for at least 6 months, because rankings take time to build and the real gains show up over several months. For ads, you can review performance every month and decide how to continue.",
  },
  {
    question: 'Who will manage my account?',
    answer:
      "You'll have a named account manager who is your single point of contact for SEO, ads, social media, and web. They're backed by specialists in SEO, advertising, and design, so each part of your campaign is handled by someone who does it every day. You'll meet your account manager on the first call, before any work begins.",
  },
  {
    question: 'What are the latest trends in digital marketing that businesses should follow?',
    answer:
      'AI-driven technologies, voice search optimization, influencer marketing, and video content techniques are some of the trends in digital marketing. By implementing these new trends into our methods, Weboin remains ahead of the curve and gives our clients a competitive advantage.',
  },
  {
    question: 'Why is SEO important for local businesses in Chennai?',
    answer:
      "SEO ensures that organizations appear in searches when clients search for local services. Weboin's AI-driven, customized local SEO strategies can boost your Google Business Profile and use geo-targeted keywords to draw in local clients.",
  },
  {
    question: 'How does social media marketing benefit businesses?',
    answer:
      "Social media helps businesses to improve sales, consumer engagement, and brand visibility. For social media platforms like Facebook, Instagram, and LinkedIn, Weboin's data-driven content strategies ensure that businesses interact with the right audience.",
  },
  {
    question: 'How does a pay-per-click (PPC) campaign work?',
    answer:
      'With PPC, businesses pay each time someone clicks their ad. Weboin helps businesses maximize conversions while reducing expenses by using AI tools to choose high-performing keywords and optimize campaigns.',
  },
  {
    question: 'How does content marketing help businesses grow?',
    answer:
      'Content marketing gives customers meaningful information and builds trust. Weboin produces interesting blogs, videos, and infographics that not only draw in visitors but also improve SEO and online presence naturally.',
  },
  {
    question: 'What makes Weboin different from other digital marketing firms in Chennai?',
    answer:
      'Weboin leads the industry with data-driven, AI-derived strategies and offers customized plans for each client. Long-term client satisfaction and stable growth are made possible by our personalized approach and end-to-end services.',
  },
  {
    question: 'Do I own my ad accounts, website, and data?',
    answer:
      'Yes. Your ad accounts, Google Analytics, and website are set up in your name, so everything we build belongs to you. If you ever decide to stop working with us, you keep your accounts, your data, and your website, and you can carry on with another team without losing anything.',
  },
  {
    question: 'Can I start with one service?',
    answer:
      "Absolutely. You don't need to buy a full package. Many clients start with a single service, such as Google Ads or SEO, to see how it performs. As your business grows and you're comfortable with the results, you can add services like social media, Meta Ads, or website work whenever it makes sense for you.",
  },
  {
    question: 'How do you get my business into Google Maps results?',
    answer:
      'We start by fixing and fully optimizing your Google Business Profile. Then we build consistent local citations and help you earn genuine customer reviews, which are key signals for local rankings. Most clients see more calls from Maps within 2 to 3 months. No agency can promise a specific position, but we track your progress every month and keep improving.',
  },
  {
    question: 'What reports will I get?',
    answer:
      "You'll get access to a live dashboard that shows your leads, calls, cost per lead, and rankings, so you can check performance whenever you like instead of waiting for a report. We also hold a monthly review call, where we walk you through the numbers, explain what's working, and agree on what to improve next.",
  },
  {
    question: "What is Weboin's strength as a digital marketing company in Chennai?",
    answer:
      'Weboin specialises in SEO, Google Ads, web development, social media marketing and digital growth strategies. We combine website development, organic search optimisation and paid advertising to help businesses strengthen their online presence, attract relevant audiences and generate enquiries.',
  },
  {
    question: 'Can Weboin help small businesses and startups?',
    answer:
      'Yes. We work with businesses at different stages of growth and help them identify suitable digital marketing strategies based on their goals, audience and budget. Whether you need a website, local SEO, Google Ads or social media marketing, we can discuss the services that fit your requirements.',
  },
  {
    question: 'Why should I choose Weboin for digital marketing in Chennai?',
    answer:
      "Weboin combines digital marketing, SEO, paid advertising and web development expertise to help businesses build and grow their online presence. With experience across different industries and digital platforms, we focus on practical strategies, transparent communication and solutions aligned with each client's business objectives.",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'top-agencies-chennai',
    title: 'Top 15 Digital Marketing Agencies in Chennai (2027)',
    category: 'Digital Marketing',
    readTime: '19 minutes',
    excerpt:
      'Compare the top 15 digital marketing agencies in Chennai for 2027 by SEO, PPC, social media and pricing. Find the right fit for your business.',
    image: '/src/assets/images/blog_chennai_agencies_1798457929173.jpg',
    body: [
      'Choosing a digital marketing agency in Chennai starts with looking past vanity metrics and reviewing verifiable lead generation case studies, transparent pricing, and account ownership terms.',
      'This comparison covers fifteen active agencies evaluated across SEO depth, Google Ads and Meta Ads execution, web engineering, reporting transparency, and contract flexibility.',
      'Before signing a retainer, confirm that ad accounts and analytics remain under your company email, request a live reporting walkthrough, and clarify who your day-to-day account manager will be.',
    ],
  },
  {
    id: 'top-seo-companies',
    title: 'Top 10 SEO Companies in Chennai for 2027 (Compared)',
    category: 'SEO',
    readTime: '27 minutes',
    excerpt:
      'Compare the top 10 SEO companies in Chennai for 2027 by services, pricing and fit. Learn how to choose the right SEO partner for your business.',
    image: '/src/assets/images/blog_seo_strategy_1798457930142.jpg',
    body: [
      'Strong SEO combines clean technical site health, local Google Business Profile signals, helpful customer-focused content, and steady authority building.',
      'We compare ten Chennai-based SEO specialists by monthly retainer ranges, reporting cadence, local pack experience, and industry track record.',
      'A trustworthy SEO partner focuses on qualified enquiries and revenue impact rather than promising guaranteed overnight #1 rankings.',
    ],
  },
  {
    id: 'best-academies',
    title: '8 Best Digital Marketing Academies in Chennai to Build Your Career in 2026–2027',
    category: 'Career',
    readTime: '11 minutes',
    excerpt:
      'Compare the 8 best digital marketing academies in Chennai for 2026–2027. See courses, projects, placement support and tools to pick the right institute.',
    image: '/src/assets/images/blog_marketing_academy_1798457929251.jpg',
    body: [
      'Hands-on campaign exposure beats theory slides when entering performance marketing, SEO, or analytics roles.',
      'We review eight leading Chennai training academies across live ad budget practice, mentoring quality, tool access, and realistic placement preparation.',
    ],
  },
  {
    id: 'google-maps-seo',
    title: 'How to Rank Higher on Google Maps and Get More Local Leads',
    category: 'Local SEO',
    readTime: '22 minutes',
    excerpt:
      'Learn how to rank higher on Google Maps with proven local SEO strategies — GBP optimization, reviews, citations, and content from a top local SEO service in Chennai.',
    image: '/src/assets/images/blog_local_maps_seo_1798457930391.jpg',
    body: [
      'When local customers search for nearby services, Google’s local map pack often captures the highest-intent phone calls and direction clicks.',
      'Start by completing every Google Business Profile field, keeping Name-Address-Phone citations identical across directories, uploading authentic site photos, and building a consistent review habit.',
    ],
  },
];

export const FOOTER_USEFUL_LINKS = [
  'Digital Marketing',
  'E-Commerce Development',
  'Search Engine Optimization',
  'Lead Generation Services',
  'Mobile App Promotions',
  'Social Media Marketing',
  'Paid Ads & PPC',
  'Personal Branding',
  'Influencer Marketing',
  'Website Development',
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#case-studies' },
  { label: 'Our Works', href: '#case-studies' },
  { label: 'Careers', href: '#footer' },
  { label: 'Contact Us', href: '#footer' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Privacy Policy', href: '#footer' },
  { label: 'Disclaimer Policy', href: '#footer' },
  { label: 'DesignRush', href: '#footer' },
  { label: 'Terms of Service', href: '#footer' },
  { label: 'Editorial Policy', href: '#footer' },
];
