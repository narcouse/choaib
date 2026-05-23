import React, { useState } from 'react';
import { Compass, Search, Palette, Code, Rocket, Clock, Check, Sparkles } from 'lucide-react';
import { PROCESS_TIMELINE } from '../data';

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);

  // Map step numbers directly to Lucide Icons
  const getIcon = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return <Search className="w-5 h-5 text-gold-400" />;
      case 2:
        return <Compass className="w-5 h-5 text-gold-400" />;
      case 3:
        return <Palette className="w-5 h-5 text-gold-400" />;
      case 4:
        return <Code className="w-5 h-5 text-gold-400" />;
      case 5:
        return <Rocket className="w-5 h-5 text-gold-400" />;
      default:
        return <Clock className="w-5 h-5 text-gold-400" />;
    }
  };

  return (
    <section id="process-timeline" className="py-24 bg-navy-950 relative overflow-hidden">
      
      {/* Decorative vertical lines and spot backdrops */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Methodology Playbook
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            Our Proven Growth Timeline <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1">
              From Ideation to Alpha
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We structure complex engineering and design targets into highly transparent, agile phases, ensuring on-time delivery and flawless structural performance.
          </p>
        </div>

        {/* Process Interaction Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Step Selector (Cols 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display font-semibold text-lg text-white mb-6 uppercase tracking-wider text-left pl-2 text-gold-400 font-mono text-xs">
              Project Phases Overview
            </h3>

            <div className="space-y-3">
              {PROCESS_TIMELINE.map((step) => {
                const isActive = activeStep === step.number;
                return (
                  <div
                    key={step.number}
                    onClick={() => setActiveStep(step.number)}
                    className={`group cursor-pointer flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-tr from-gold-500/10 to-navy-900 border-gold-400'
                        : 'bg-navy-900/55 border-gold-500/5 hover:border-gold-500/20 hover:bg-navy-900'
                    }`}
                  >
                    {/* Circle step pointer */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isActive
                        ? 'bg-gold-500 border-gold-500 text-navy-950'
                        : 'bg-navy-950 border-gold-500/20 text-gold-400 group-hover:border-gold-500/40'
                    }`}>
                      {isActive ? (
                        <span className="font-display font-extrabold text-sm text-navy-950">{step.number}</span>
                      ) : (
                        getIcon(step.number)
                      )}
                    </div>

                    <div className="text-left">
                      <span className="block font-mono text-[9px] uppercase text-gold-300 tracking-widest leading-none mb-1">
                        Phase {step.number} &bull; {step.duration}
                      </span>
                      <span className={`block font-display font-medium text-sm sm:text-base ${
                        isActive ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gray-200'
                      }`}>
                        {step.title}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Immersive active step cards (Cols 6-12) */}
          <div className="lg:col-span-7">
            {PROCESS_TIMELINE.map((step) => {
              const isActive = activeStep === step.number;
              if (!isActive) return null;

              return (
                <div
                  key={step.number}
                  className="glass-panel p-8 sm:p-10 rounded-2xl border border-gold-400/30 bg-navy-900/40 text-left relative overflow-hidden"
                >
                  {/* Decorative glowing gradient inside the viewer */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />

                  {/* Top stamp row */}
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold-500/10">
                    <div className="flex items-center space-x-2.5 text-gold-400">
                      <Sparkles className="w-5 h-5" />
                      <span className="font-mono text-[11px] uppercase tracking-widest font-bold">
                        Detailed Phase Blueprints
                      </span>
                    </div>

                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-400 rounded-full">
                      <span className="font-mono text-[10px] uppercase font-semibold">{step.duration} Timeline</span>
                    </div>
                  </div>

                  {/* Main Title Description block */}
                  <div className="space-y-4 mb-8">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-wide">
                      Phase {step.number}: {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Concrete check objectives */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-xs uppercase tracking-wider text-gold-400 mb-2">
                      Key Contributions & Deliverables:
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {step.details.map((detail, idx) => (
                        <div
                          key={idx}
                          className="flex items-start space-x-3 bg-navy-950 p-3 rounded-lg border border-gold-500/5 hover:border-gold-500/10 transition-colors"
                        >
                          <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-gray-400 leading-normal">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic interactive indicator help banner */}
                  <div className="mt-8 pt-6 border-t border-gold-500/10 text-xs text-gray-500 leading-snug">
                    *Timeline coordinates are adjusted dynamically according to team availability and customer requirements. All code modules are finalized and checked via strict code unit checkers.
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
