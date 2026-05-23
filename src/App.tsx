import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import PortfolioPage from './components/PortfolioPage';
import ProcessTimeline from './components/ProcessTimeline';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsPage from './components/TermsPage';
import { Page } from './types';
import { ArrowUp, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll variables to display Back to Top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // High-performance SEO Header Injection (Schema markup & metadata)
  useEffect(() => {
    // 1. Dynamic Title coordination & Metadata
    const titles: Record<Page, string> = {
      home: 'INTACTO YA LLC | Luxury Modern Digital Agency | Montana',
      about: 'About Us | Professional Digital Transformation & Innovation | INTACTO YA LLC',
      services: 'Our Premium Services | Web Dev, SEO, Marketing & Brand Strategy | INTACTO YA LLC',
      portfolio: 'Our Strategic Case Portfolio | Proven Digital Success | INTACTO YA LLC',
      blog: 'Strategic Knowledge Reports & Technical Briefings | INTACTO YA LLC',
      contact: 'Request Consultation | Turn Digital Dreams to Power | INTACTO YA LLC',
      privacy: 'Compliance Privacy Policy & Protection Standards | INTACTO YA LLC',
      terms: 'Corporate Engagement Terms of Service & Licensing | INTACTO YA LLC'
    };

    const descriptions: Record<Page, string> = {
      home: 'INTACTO YA LLC helps businesses grow online through high-end custom websites, robust digital marketing, corporate branding guidelines, technical SEO, and scaling strategies.',
      about: 'Learn about the innovative mission statement, verified development metrics, and core growth-focused principles of INTACTO YA LLC, leading Montana digital agency.',
      services: 'Browse bespoke capabilities designed to unlock scale: customized React codebases, search visibility clusters, commercial marketing pipelines, and sensory packaging guidelines.',
      portfolio: 'Review empirical outcomes of our digital transformations: reservations systems, Fintech analytics panels, enterprise supply-chain indexing models.',
      blog: 'Explore digital briefings on headless codes, conversion optimization psychology, and semantic search engine indexing models.',
      contact: 'Arrange an architectural briefing with INTACTO YA LLC. Let\'s outline customized codes, target search frameworks, and premium visual guidelines.',
      privacy: 'Review our corporate privacy policies, data protection controllers, cookies usage rules, and audit parameters at INTACTO YA LLC.',
      terms: 'Read the regulatory website terms of service, payment schedules, and liability frames of INTACTO YA LLC.'
    };

    document.title = titles[activePage];

    // Update descriptive meta tags
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', descriptions[activePage]);

    // Open Graph meta tags orchestration
    const ogProperties = {
      'og:title': titles[activePage],
      'og:description': descriptions[activePage],
      'og:type': 'website',
      'og:image': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      'og:site_name': 'INTACTO YA LLC'
    };

    Object.entries(ogProperties).forEach(([property, val]) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (!ogTag) {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', property);
        document.head.appendChild(ogTag);
      }
      ogTag.setAttribute('content', val);
    });

    // 2. Local Business JSON-LD Schema injection for Montana agency SEO
    const schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      'name': 'INTACTO YA LLC',
      'image': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
      'url': window.location.origin,
      'telephone': '+1-406-555-0190',
      'email': 'connect@intactoya.com',
      'address': [
        {
          '@type': 'PostalAddress',
          'streetAddress': '1001 S MAIN ST, STE 600',
          'addressLocality': 'Kalispell',
          'addressRegion': 'MT',
          'postalCode': '59901-1498',
          'addressCountry': 'USA'
        },
        {
          '@type': 'PostalAddress',
          'streetAddress': '127 N HIGGINS AVE, STE 307D #2493',
          'addressLocality': 'Missoula',
          'addressRegion': 'MT',
          'postalCode': '58602',
          'addressCountry': 'USA'
        }
      ],
      'priceRange': '$$$$',
      'areaServed': ['Kalispell, MT', 'Missoula, MT', 'Montana', 'USA'],
      'knowsAbout': [
        'Web Development',
        'Digital Marketing & Lead Generation',
        'SEO Optimization',
        'Branding & Corporate Visual Identity',
        'Content Creation & Videography',
        'Business Scaling & Tech Stack Strategy'
      ]
    };

    let schemaScript = document.getElementById('seo-schema-markup');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('id', 'seo-schema-markup');
      schemaScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(schemaScript);
    }
    schemaScript.innerHTML = JSON.stringify(schemaObj, null, 2);

    return () => {
      // clean up local markup elements when navigation shifts context
    };
  }, [activePage]);

  // Handle Dynamic Page Transitions
  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return (
          <div className="animate-fade-in">
            <Hero onNavigate={setActivePage} />
            <AboutSection />
            <ServicesSection onNavigate={setActivePage} />
            <WhyChooseUs />
            <ProcessTimeline />
            {/* Quick Consultation Ribbon (Home Page Conversion Catalyst) */}
            <section className="py-20 bg-gradient-to-br from-navy-900 to-navy-950 border-t border-b border-gold-500/10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3.5 py-1.5 rounded-full border border-gold-500/15 inline-block">
                  Launch Your Ascent
                </span>
                <h3 className="font-display font-medium text-2xl sm:text-3xl md:text-4xl text-white tracking-wide">
                  Formulate Your Custom Growth Roadmap
                </h3>
                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                  We join your organization as strategic stakeholders. Contact INTACTO YA LLC to receive detailed competitive auditing and custom React prototyping scopes.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setActivePage('contact')}
                    className="relative overflow-hidden group px-8 py-3.5 rounded-xl font-display text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 transition-all duration-300 shadow-lg shadow-gold-500/5 hover:shadow-gold-500/20"
                  >
                    Start Your Project
                  </button>
                </div>
              </div>
            </section>
          </div>
        );
      case 'about':
        return (
          <div className="pt-20">
            <AboutSection />
            <WhyChooseUs />
            {/* Extended Values Manifesto Row */}
            <section className="py-16 bg-navy-950 border-t border-gold-500/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
                  <div className="text-left space-y-4">
                    <h3 className="font-display font-semibold text-xl text-white">Innovation First Policy</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      We continuously test early releases of technology stacks to ensure your products never suffer from technical decay. We build for performance, maintaining full responsiveness across browsers and viewport widths.
                    </p>
                  </div>
                  <div className="text-left space-y-4">
                    <h3 className="font-display font-semibold text-xl text-white">Guaranteed Local Sourcing</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      INTACTO YA LLC is fully registered and managed in Montana, US. Every developer, copywriter, and designer on your portfolio acts with direct, dedicated care and strict compliance alignment indicators.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      case 'services':
        return (
          <div className="pt-20">
            <ServicesSection onNavigate={setActivePage} />
            <ProcessTimeline />
          </div>
        );
      case 'portfolio':
        return (
          <div className="pt-20">
            <PortfolioPage />
          </div>
        );
      case 'blog':
        return (
          <div className="pt-20">
            <BlogPage />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-20">
            <ContactPage />
          </div>
        );
      case 'privacy':
        return (
          <div className="pt-20">
            <PrivacyPolicyPage />
          </div>
        );
      case 'terms':
        return (
          <div className="pt-20">
            <TermsPage />
          </div>
        );
      default:
        return <Hero onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col justify-between overflow-x-hidden select-none antialiased">
      
      {/* Sticky Premium Navbar */}
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      {/* Primary Dynamic Structural Content Layer */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* Compliant Standard Corporate Footer */}
      <Footer onNavigate={setActivePage} />

      {/* Floating Micro back-to-top control */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-navy-900/80 hover:bg-gold-500 border border-gold-500/25 hover:border-gold-500 text-gold-400 hover:text-navy-950 shadow-xl shadow-black/30 backdrop-blur-md transition-all duration-300 focus:outline-none transform hover:-translate-y-1 active:scale-95 group"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:animate-bounce-slow" />
        </button>
      )}

    </div>
  );
}
