import React, { useState } from 'react';
import { 
  Code, 
  Megaphone, 
  TrendingUp, 
  Crown, 
  FileText, 
  Briefcase, 
  ArrowRight, 
  Check, 
  X, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { ServiceItem, Page } from '../types';

interface ServicesSectionProps {
  onNavigate: (page: Page) => void;
}

export default function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Helper to map icon key string explicitly to Lucide Component
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-6 h-6 text-gold-400" id="icon-web" />;
      case 'Megaphone':
        return <Megaphone className="w-6 h-6 text-gold-400" id="icon-marketing" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-gold-400" id="icon-seo" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-gold-400" id="icon-branding" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-gold-400" id="icon-content" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-gold-400" id="icon-business" />;
      default:
        return <Briefcase className="w-6 h-6 text-gold-400" />;
    }
  };

  const handleStartProject = (serviceName: string) => {
    setSelectedService(null);
    onNavigate('contact');
    // Pre-scroll or log action if needed, standard page navigation triggers smooth scroll on mount
  };

  return (
    <section id="services-module" className="py-24 bg-navy-950 relative overflow-hidden">
      
      {/* Background spot elements */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-navy-800/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div id="services-header" className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Custom Services Suite
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            Bespoke Solutions Built <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1">
              For Exponential Growth
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            From performance optimized codes to strategic enterprise SEO pipelines, INTACTO YA LLC builds modern digital ecosystems to secure organic supremacy and high-conversion metrics.
          </p>
        </div>

        {/* Services Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              className="group relative rounded-2xl overflow-hidden glass-panel border border-gold-500/10 hover:border-gold-500/35 transition-all duration-500 flex flex-col justify-between hover:-translate-y-2 bg-navy-900/60 p-1"
            >
              {/* Outer Glow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="p-6 sm:p-8 flex-grow">
                {/* Visual Thumbnail Frame */}
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6 border border-gold-500/10">
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Icon Box */}
                  <div className="absolute top-4 left-4 z-25 w-12 h-12 rounded-xl bg-navy-950/90 backdrop-blur-md border border-gold-500/20 flex items-center justify-center p-2.5 shadow-lg shadow-black/40">
                    {renderIcon(service.iconName)}
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide mb-3 group-hover:text-gold-300 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              {/* Lower Interactions Row */}
              <div className="p-6 pt-0 border-t border-gold-500/5 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="font-display text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300 focus:outline-none flex items-center space-x-1.5 transition-colors group"
                >
                  <span>Explore Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => handleStartProject(service.title)}
                  className="p-2.5 rounded-lg bg-gold-500/5 hover:bg-gold-500 border border-gold-500/10 hover:border-gold-500 hover:text-navy-950 text-gold-400 transition-all duration-300 transform active:scale-95"
                  aria-label={`Get started with ${service.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal Panel */}
        {selectedService && (
          <div
            id="service-detail-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/90 backdrop-blur-lg animate-fade-in transition-all duration-300"
          >
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-navy-900 border border-gold-500/30 p-6 sm:p-10 shadow-2xl shadow-gold-500/10 text-left">
              
              {/* Close Button Trigger */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-navy-950 hover:bg-gold-500 border border-gold-500/15 hover:border-gold-500 text-gray-300 hover:text-navy-950 transition-all duration-300 focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start pt-4">
                
                {/* Visual Cover Half */}
                <div className="space-y-6">
                  <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden border border-gold-500/20">
                    <img
                      src={selectedService.image}
                      alt={selectedService.title}
                      className="w-full h-full object-cover filter brightness-[0.80]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                  </div>

                  <div className="bg-navy-950/80 border border-gold-500/10 p-5 rounded-xl space-y-4">
                    <div className="flex items-center space-x-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Value Objectives</span>
                    </div>
                    <ul className="space-y-2.5">
                      {selectedService.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start text-xs sm:text-sm text-gray-300 leading-normal">
                          <Check className="w-4 h-4 text-gold-400 shrink-0 mr-2.5 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Information Half */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-wide mb-3">
                      {selectedService.title}
                    </h3>
                    <div className="w-20 h-0.5 bg-gradient-to-r from-gold-400 to-transparent" />
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {selectedService.fullDescription}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-xs uppercase tracking-wider text-gold-400">
                      Primary Service Capabilities:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.features.map((feat, key) => (
                        <div key={key} className="flex items-center space-x-2 bg-navy-950 p-3 rounded-lg border border-gold-500/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                          <span className="text-xs text-gray-400">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-6 border-t border-gold-500/10 flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => handleStartProject(selectedService.title)}
                      className="flex-1 py-3 px-6 rounded-lg font-display text-xs font-bold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 hover:shadow-lg transition-all text-center"
                    >
                      Request Quote
                    </button>
                    <button
                      onClick={() => setSelectedService(null)}
                      className="flex-1 py-3 px-6 rounded-lg font-display text-xs font-semibold uppercase tracking-wider text-white border border-gold-500/10 hover:bg-gold-500/5 text-center transition-colors"
                    >
                      Close Overview
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
