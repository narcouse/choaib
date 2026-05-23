import { ServiceItem, PortfolioItem, BlogPost, ProcessStep, SkillItem } from './types';

export const SKILL_ITEMS: SkillItem[] = [
  { name: 'Web Development', percentage: 95 },
  { name: 'Digital Marketing', percentage: 90 },
  { name: 'SEO Optimization', percentage: 88 },
  { name: 'Brand Strategy', percentage: 85 },
  { name: 'Content Creation', percentage: 87 }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    shortDescription: 'Custom, blazing-fast, and luxury interactive web design for outstanding digital products.',
    fullDescription: 'We build high-performance web applications designed with pixel perfection. Combining clean architecture, responsiveness, and state-of-the-art interactive design, we turn your product ideas into fully-fledged digital ecosystems that load in milliseconds and convert visitors to loyal clients.',
    iconName: 'Code',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Engineered with React, Vite & Tailwind CSS',
      'Ultra-fast load times and perfect lighthouse scores',
      'Fully custom layouts (no rigid, template constraints)',
      'Immersive interactive layouts and scroll micro-animations'
    ],
    features: [
      'E-Commerce & Payment Gateways',
      'Custom CRM & SaaS Integrations',
      'Responsive Fluid Layouts',
      'Accessibility (WCAG) Conforming Core'
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Conversion-driven multi-platform campaigns targeting high-yield customer segments.',
    fullDescription: 'Accelerate acquisition and retention using smart digital marketing structures. We do not just run ads—we design comprehensive customer-journey funnels. From multi-channel social media marketing to algorithmic target optimization, we maximize your ROAS and capture demand at scale.',
    iconName: 'Megaphone',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Data-driven client acquisition tracking',
      'Clear marketing attribution structures',
      'Dynamic ad creative development',
      'Continuous A/B design experimentations'
    ],
    features: [
      'Social Media Ads (Meta, LinkedIn, TikTok)',
      'Google PPC & Retargeting Loops',
      'Email Marketing Automation Automation',
      'Predictive Cohort Value Analytics'
    ]
  },
  {
    id: 'seo-optimization',
    title: 'SEO Optimization',
    shortDescription: 'Dominate organic search visibility and scale highly intentful business leads.',
    fullDescription: 'Stop paying for every single click. Our SEO Optimization services secure sustainable top positions on major search engines. We reconstruct crawl architecture, enhance semantic content, build authoritative backlink profiles, and dominate competitive rankings to drive reliable intent-ready traffic.',
    iconName: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1571721795195-a4ca2d33702d?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'In-depth technical SEO crawl audits',
      'Advanced semantic competitor GAP analysis',
      'Optimized content blueprints for search intent',
      'Sustainable search presence and authority gains'
    ],
    features: [
      'Core Web Vitals Core Optimization',
      'Local Business & Schema Architecture Markup',
      'Content Clusters & Link Earning Campaigns',
      'Rank & Search Visibility Dashboard Updates'
    ]
  },
  {
    id: 'branding-identity',
    title: 'Branding & Identity',
    shortDescription: 'Forging iconic visual universes and cohesive brand stories for legendary presence.',
    fullDescription: 'A modern brand must be immediately recognizable. We build the complete sensory system of your company. From brand archetypes, custom logos, unique high-end color palettes to brand Books, typography rules, and luxury styling, we establish a legendary identity that resonates with high-end clientele.',
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Visual positioning designed for custom prestige',
      'Complete typography systems & styling templates',
      'Design assets configured for digital & offline print',
      'Memorable brand story structure and guidelines'
    ],
    features: [
      'Logo Systems & Brand Guidelines',
      'Premium Packaging Design',
      'Brand Voice & Semantic Copy Systems',
      'Strategic Naming & Trademark Layout'
    ]
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    shortDescription: 'Cinematic video content, high-tier copywriting, articles, and brand assets.',
    fullDescription: 'Content is the heartbeat of community trust. We produce luxury-grade cinematic videography, high-quality professional photography, and authoritative articles that build deep intellectual credibility. By designing high-retention social assets, we keep your audience consistently engaged and inspired.',
    iconName: 'FileText',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Expert copywriting designed for target emotion',
      'Stunning high-definition graphic designs',
      'Engaging animations and interactive features',
      'Consistent publication blueprints to match'
    ],
    features: [
      'Cinematic Commercial Video production',
      'Luxury Product Photography assets',
      'Technical White Papers & Research posts',
      'Interactive Social Media Graphic Templates'
    ]
  },
  {
    id: 'business-growth',
    title: 'Business Growth Strategy',
    shortDescription: 'Consulting, architectural positioning, and tech stacks built for scale.',
    fullDescription: 'Growth is never accidental. We join your team as strategic design partners to evaluate operations, digitize legacy workflows, and automate systems. By pairing cutting-edge AI pipelines with modern business architecture, we remove scaling bottlenecks and unlock exponential revenues.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
    benefits: [
      'Clear scale path with minimal operational waste',
      'Custom tech stacks designed to match scale budgets',
      'Detailed unit economics analysis and optimizations',
      'Strategic system modeling and scaling support'
    ],
    features: [
      'Process & Customer CRM Automation',
      'Analytics Setup & Metric Tracking Integration',
      'Tech Stack Architecture Audit & Shift',
      'Revenue Channel Optimization Workshops'
    ]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'vespera-resorts',
    title: 'Vespera Luxury Resorts',
    category: 'Websites',
    description: 'A custom, high-end reservation platform and virtual tour system for a prestigious resort brand.',
    fullDetail: 'We designed and engineered a custom, immersive resort reservation platform with real-time room previews, spatial selection, and luxury visual storytelling. Using advanced React micro-components and fluid CSS canvas loops, we brought the physical paradise into the digital context.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    results: '+142% Online Bookings & -30% Portal Friction',
    client: 'Vespera Hospitality Group',
    year: '2025',
    scope: ['UI/UX Design', 'Custom Reservation Core', 'Interactive 3D Render Overlays', 'Vite React Execution']
  },
  {
    id: 'nova-trade',
    title: 'Nova Trade Global',
    category: 'Websites',
    description: 'High-frequency modern fintech dashboard and asset statistics tracking interface.',
    fullDetail: 'Nova Trade required a real-time visual system capable of updates without visual lag. We engineered a robust dashboard using performance-focused React states, WebSocket routing indicators, and deep navy-gold accents matching their luxury financial target brackets.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    results: '99.99% Rendering Uptime & 240ms Interaction Lag',
    client: 'Nova Capital Group LLC',
    year: '2025',
    scope: ['Component Architecture', 'Real-time WebSockets', 'Financial Visualizer Charts', 'Luxury UI Interface']
  },
  {
    id: 'zenith-campaign',
    title: 'Zenith Cosmetics Launch',
    category: 'Marketing',
    description: 'Strategic beauty campaign centered on influencer alignment and high-yield paid acquisition.',
    fullDetail: 'We structured and managed a 90-day multi-channel digital marketing push utilizing highly curated dynamic ad templates, luxury video previews, and micro-influencer product boxes. This campaign created an organic network loop that generated substantial conversion volumes.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
    results: '3.4x Return on Ad Spend (ROAS) & 60K New Customer Leads',
    client: 'Zenith Organic Co.',
    year: '2026',
    scope: ['Growth Marketing Strategy', 'PPC Management', 'Influncer Gifting Architecture', 'Retargeting Funnel Built']
  },
  {
    id: 'aethelgard-branding',
    title: 'Aethelgard Premium Spirits',
    category: 'Branding',
    description: 'High-end branding style system, trademark typography, and sensory bottle packaging design.',
    fullDetail: 'To capture premium European custom retail shares, Aethelgard needed an identity that felt ancient yet contemporary. We built a customized brand book with custom letterforms, textured paper foil guidelines, and deep royal-gold accent signatures.',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=800&auto=format&fit=crop',
    results: '100% Retailer Adoption Index & Award for Craft Branding',
    client: 'Aethelgard Distilleries Ltd',
    year: '2025',
    scope: ['Brand Strategy', 'Logo & Typography Design', 'Bespoke Package Engineering', 'Visual Asset Templates']
  },
  {
    id: 'apex-logistics',
    title: 'Apex Logistics Network',
    category: 'SEO',
    description: 'Enterprise search engine presence campaign focusing on supply chain search terms.',
    fullDetail: 'By constructing custom thematic landing clusters and fixing structural redirect loops across 400 branches, we positioned Apex at the top of national logistics search strings, bypassing expensive AdWords rely schemes.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    results: 'Ranked #1 for 48 Core Supply Chain Keywords & +350% Organic Traffic',
    client: 'Apex Logistics Corp',
    year: '2026',
    scope: ['Technical SEO Code Restructure', 'Content Silo Architecture', 'Premium Backlink Earn Loop', 'Schema Markup Injection']
  },
  {
    id: 'future-energy-summit',
    title: 'Future Energy Summit',
    category: 'Content',
    description: 'A complete content suite featuring cinematic video documentaries and official white papers.',
    fullDetail: 'We drafted authoritative summit position papers, produced a 4-part premium cinematic speaker intro series, and developed interactive digital handouts that converted summit participants into high-tier venture subscribers.',
    image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?q=80&w=800&auto=format&fit=crop',
    results: '1.2M Cross-Channel Video Views & $14M Pledged Growth Investment',
    client: 'Montana Institute of Energy',
    year: '2025',
    scope: ['Cinematic Film Production', 'Executive Speech Writing', 'Whitepaper Research Design', 'PR Distribution Assets']
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'scaling-conversion-2026',
    title: 'The Blueprint for Luxury Brand Digital Conversions in 2026',
    category: 'Strategy',
    summary: 'Discover how elegant design paradigms, minimalist layouts, and micro-interactions elevate product confidence and double lead-to-meeting ratios.',
    content: 'In 2026, the digital space is overcrowded with flashing popups and robotic AI copy. High-end clients and qualified leads are experiencing profound fatigue. Premium services and luxury items require a massive shift: architectural honesty. By prioritizing generous negative space, sophisticated typography (such as Space Grotesk paired with clean Inter), and buttery smooth animations, a brand signals absolute confidence. We break down the specific visual triggers, response timing, and interactive strategies that convert executive-level visitors into high-paying enterprise contracts.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop',
    date: 'May 12, 2026',
    readTime: '6 min read',
    author: {
      name: 'Alec Bennett',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      role: 'Creative Director'
    },
    tags: ['Luxury Branding', 'UI/UX Design', 'Conversion Optimization']
  },
  {
    id: 'headless-react-advantages',
    title: 'Why Static Headless React Architectures Outperform Legacy Platforms',
    category: 'Development',
    summary: 'An depth look into Core Web Vitals, headless content engines, and how Vite and React deliver unmatched loading speeds.',
    content: 'A customer waiting more than 2 seconds for a page load is a customer lost. Studies show high-net-worth individuals bounce at double the normal rate when encountering laggy transitions. Legacy architectures like WordPress and cumbersome page-builders introduce deep layers of blocking JavaScript. Adopting modern static React wrappers compiled via Vite ensures that style modules, route scripts, and media resources are bundled modularly. In this report, our technical teams present concrete load-speed case studies and explain the business growth benefits of sub-second render speeds.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    date: 'April 28, 2026',
    readTime: '8 min read',
    author: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      role: 'Principal Engineer'
    },
    tags: ['React Router', 'Vite', 'Core Web Vitals', 'Load Speed']
  },
  {
    id: 'search-intent-semantic-seo',
    title: 'Beyond Keywords: Deep Semantic Structures for High-Volume SEO',
    category: 'SEO',
    summary: 'Unpacking modern vector search, search engine rank structures, and programmatic structured schema layouts.',
    content: 'Google\'s search algorithm has evolved from simple keyword strings to multi-dimensional vector math. The modern rank tracker values semantic clusters and factual entity matching above raw backlink counts. To command major industry terms, your platform needs to answer high-intent scenarios comprehensively. We outline our proven content-silo blueprint, demonstrate how structured JSON-LD schemas can establish immediate domain trust, and show you how to structure an organic authority growth loop.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    date: 'March 15, 2026',
    readTime: '5 min read',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop',
      role: 'SEO Strategist'
    },
    tags: ['Organic SEO', 'Search Intent', 'JSON-LD Schema']
  }
];

export const PROCESS_TIMELINE: ProcessStep[] = [
  {
    number: 1,
    title: 'Discovery & Audit',
    description: 'We run deep audits on your current digital presence, target market, competitive landscape, and overall code architecture.',
    duration: 'Week 1',
    details: [
      'Detailed stakeholder interviews',
      'Technical SEO performance audit',
      'Competitor marketing GAP analysis',
      'Target segment identity workshops'
    ]
  },
  {
    number: 2,
    title: 'Strategy & Wireframing',
    description: 'Developing high-fidelity blueprints, content maps, visual strategy direction, and exact technical scopes.',
    duration: 'Weeks 2-3',
    details: [
      'Information architecture map design',
      'Low&mid-fidelity UX interactive mockup',
      'Technology stack alignment recommendation',
      'Channel expansion strategy playbook formulation'
    ]
  },
  {
    number: 3,
    title: 'Luxury UI/UX Design',
    description: 'Designing bespoke layouts with elegant custom palettes, responsive grids, and gorgeous micro-interaction guides.',
    duration: 'Weeks 4-5',
    details: [
      'Tailored dark-navy & gold interface prototypes',
      'Interactive Figma design assets',
      'Custom motion animation definitions',
      'Consistent typography hierarchical systems'
    ]
  },
  {
    number: 4,
    title: 'Bespoke Development & Tech Build',
    description: 'Coding high-performance systems with clean React, compiling via Vite, and verifying optimal page speeds.',
    duration: 'Weeks 6-8',
    details: [
      'Clean modular React TypeScript coding',
      'Tailwind fluid utility optimization',
      'SEO meta and schema injection',
      'Extreme cross-browser and lighthouse testing'
    ]
  },
  {
    number: 5,
    title: 'Launch & Continuous Growth',
    description: 'Synchronized live deployment, real-time analytics monitoring, feedback audits, and long-term marketing adjustments.',
    duration: 'Week 9+',
    details: [
      'Multi-cdn deployment & cloud hosting setup',
      'Google Tag Manager & custom analytics verification',
      'Launch marketing campaign deployment',
      'Quarterly performance & strategy adjustments'
    ]
  }
];
