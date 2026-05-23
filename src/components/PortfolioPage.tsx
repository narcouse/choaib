import React, { useState } from 'react';
import { Sparkles, Eye, X, Check, ArrowRight, TrendingUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { PortfolioItem } from '../types';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Websites' | 'Marketing' | 'Branding' | 'SEO' | 'Content'>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  // Category tags mapping
  const categories: ('All' | 'Websites' | 'Marketing' | 'Branding' | 'SEO' | 'Content')[] = [
    'All',
    'Websites',
    'Marketing',
    'Branding',
    'SEO',
    'Content'
  ];

  // Filtering Logic
  const filteredProjects = activeFilter === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((proj) => proj.category === activeFilter);

  return (
    <section id="portfolio-page" className="py-24 bg-navy-950 relative overflow-hidden min-h-screen">
      
      {/* Dynamic spot decorations */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Curated Showroom
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            Elite Case Studies & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1">
              Proven Digital Outcomes
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We partner with premier companies to architect market-leading systems. Explore our recent achievements across development, search authority, and brand identity.
          </p>
        </div>

        {/* Dynamic Category Filtering Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16 border-b border-gold-500/10 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-lg font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 border focus:outline-none ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-gold-300 to-gold-500 text-navy-950 border-gold-400 font-bold shadow-lg shadow-gold-500/15 scale-105'
                  : 'bg-navy-900 border-gold-500/10 text-gray-300 hover:text-white hover:border-gold-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer relative overflow-hidden rounded-2xl glass-panel border border-gold-500/10 bg-navy-900/40 p-4 transition-all duration-500 hover:-translate-y-2 hover:border-gold-500/35"
            >
              {/* Image Frame with Overlay Hover Anchor */}
              <div className="relative h-64 w-full rounded-xl overflow-hidden mb-5">
                <div className="absolute inset-0 bg-navy-950/20 group-hover:bg-navy-950/60 transition-colors duration-400 z-10" />
                
                {/* Dynamic Gold Overlay Accent on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-20">
                  <div className="w-12 h-12 rounded-full bg-gold-400 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-400">
                    <Eye className="w-5 h-5 text-navy-950 font-bold" />
                  </div>
                </div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Category Stamp */}
                <span className="absolute top-4 right-4 z-20 font-mono text-[9px] uppercase tracking-widest bg-navy-950/90 text-gold-400 border border-gold-500/20 px-3 py-1 rounded-full backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Text metadata */}
              <div className="space-y-3 px-1">
                <h3 className="font-display font-semibold text-lg text-white group-hover:text-gold-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-normal line-clamp-2">
                  {project.description}
                </p>

                {/* Performance Outcome Stats Pill */}
                <div className="pt-2">
                  <div className="inline-flex items-center space-x-2 bg-gold-500/5 border border-gold-500/20 px-3 py-1.5 rounded-lg">
                    <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
                    <span className="font-mono text-[10px] text-gold-300 font-semibold uppercase tracking-wider">
                      {project.results}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Project Case Studies Modal */}
        {selectedProject && (
          <div
            id="portfolio-case-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/90 backdrop-blur-lg animate-fade-in transition-all duration-300"
          >
            <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-navy-905 bg-navy-900 border border-gold-500/35 p-6 sm:p-10 shadow-3xl shadow-gold-500/10 text-left">
              
              {/* Close Modal Trigger */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-navy-950 hover:bg-gold-500 border border-gold-500/15 hover:border-gold-500 text-gray-300 hover:text-navy-950 transition-all duration-300 focus:outline-none z-30"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start pt-4">
                
                {/* Column A: Curated Visual and Stats */}
                <div className="space-y-6">
                  <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden border border-gold-500/20 shadow-lg">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent opacity-40" />
                  </div>

                  {/* Core High Intensity Outcome Stat Box */}
                  <div className="bg-gradient-to-br from-navy-950 to-navy-900 border-2 border-gold-500/20 p-6 rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 block mb-1">Empiric Success Metric</span>
                    <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-tight">
                      {selectedProject.results}
                    </h4>
                  </div>
                </div>

                {/* Column B: Executive Summary Details */}
                <div className="space-y-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-gold-400 block mb-1">
                      {selectedProject.category} &bull; Case Portfolio
                    </span>
                    <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-wide">
                      {selectedProject.title}
                    </h3>
                    <div className="w-16 h-0.5 bg-gold-400 mt-2" />
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {selectedProject.fullDetail}
                  </p>

                  {/* Metadata coordinates */}
                  <div className="grid grid-cols-2 gap-4 bg-navy-950 p-4 rounded-xl border border-gold-500/5">
                    <div>
                      <span className="font-mono text-[9px] uppercase text-gray-500 block">Acquired Client</span>
                      <span className="text-xs sm:text-sm text-gray-200 font-medium">{selectedProject.client}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[9px] uppercase text-gray-500 block">Timeline Scope</span>
                      <span className="text-xs sm:text-sm text-gray-200 font-medium">Completed in {selectedProject.year}</span>
                    </div>
                  </div>

                  {/* Operational Scope list */}
                  <div className="space-y-3">
                    <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-gold-400">
                      Project Operations & Contributions:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.scope.map((val, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-gray-400 leading-none">
                          <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Drawer Bar */}
                  <div className="pt-6 border-t border-gold-500/10 flex items-center justify-end">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="px-6 py-2.5 rounded-lg font-display text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 hover:shadow"
                    >
                      Close Case Study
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
