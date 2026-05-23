import React, { useState, useEffect } from 'react';
import { Target, Shield, Zap, Sparkles, Award } from 'lucide-react';
import { SKILL_ITEMS } from '../data';

export default function AboutSection() {
  const [animatedPercentages, setAnimatedPercentages] = useState<number[]>(SKILL_ITEMS.map(() => 0));

  useEffect(() => {
    // Initiate progression bar animation upon layout mount
    const timer = setTimeout(() => {
      setAnimatedPercentages(SKILL_ITEMS.map(skill => skill.percentage));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const coreValues = [
    {
      icon: Zap,
      title: 'Groundbreaking Innovation',
      desc: 'We merge emerging front-end React ecosystems with state-of-the-art marketing funnels to command digital superiority.'
    },
    {
      icon: Sparkles,
      title: 'Artistic Creativity',
      desc: 'We craft immersive digital environments. Every spacing choice, typeface selection, and interaction is tailored to convey authority.'
    },
    {
      icon: Shield,
      title: 'Uncompromised Reliability',
      desc: 'We establish secure, scalable, and completely responsive architectures that achieve perfect uptime and high speed profiles.'
    },
    {
      icon: Award,
      title: 'Long-term Success Focus',
      desc: 'We do not sell quick fixes. INTACTO YA LLC builds sustainable scaling loops designed for perpetual ROI and enterprise valuation.'
    }
  ];

  return (
    <section id="about-module" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Decorative gold background glowing orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div id="about-header" className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Intellectual Agency Manifesto
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            Pioneering the Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-bold">
              High-Performance Digital Scale
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            INTACTO YA LLC is established to bridge the gap between creative storytelling and custom technical engineering, positioning brands at the forefront of their industries.
          </p>
        </div>

        {/* Binary Layout Grid: Mission and Skill Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Column A: Manifesto Column */}
          <div className="space-y-8">
            <div className="border-l-4 border-gold-400 pl-6 space-y-4">
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-white">
                Our Dedicated Mission
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                To transform ambitious business organizations through the strategic integration of modern web technologies, performance search engine visibility, high-conversion acquisition funnels, and iconic brand identity. We turn abstract goals into tangible digital powerhouses.
              </p>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              We operate at the intersection of aesthetic prestige and rigorous engineering. By selecting contemporary React pipelines, optimizing Core Web Vitals, and designing and maintaining bespoke marketing frameworks, we guide our clients on a path toward sustainable, long-term business victory.
            </p>

            {/* Micro grid of values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {coreValues.slice(0, 2).map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="glass-panel p-5 rounded-xl border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-gold-400" />
                    </div>
                    <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-2">
                      {val.title}
                    </h4>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column B: Performance Skill Graphs */}
          <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-gold-500/10 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 via-transparent to-transparent pointer-events-none rounded-2xl" />
            
            <div className="mb-8">
              <div className="flex items-center space-x-2 text-gold-400 font-mono text-[11px] uppercase tracking-widest mb-2">
                <Target className="w-4 h-4" />
                <span>Audited Capabilities Matrix</span>
              </div>
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-wide">
                Engineered Performance
              </h3>
            </div>

            {/* Progressive Bars list */}
            <div className="space-y-6">
              {SKILL_ITEMS.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-300 font-medium font-display tracking-wide uppercase">{skill.name}</span>
                    <span className="text-gold-400 font-semibold font-mono">{animatedPercentages[index]}%</span>
                  </div>
                  <div className="h-2 bg-navy-950 rounded-full overflow-hidden border border-gold-500/5 relative">
                    <div
                      className="h-full bg-gradient-to-r from-gold-500 via-gold-450 to-gold-300 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${animatedPercentages[index]}%` }}
                    />
                    {/* Shimmer glowing line inside */}
                    <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </div>
                </div>
              ))}
            </div>

            {/* Strategic assurance widget */}
            <div className="mt-8 pt-6 border-t border-gold-500/10 flex items-center space-x-4">
              <div className="text-3xl font-display font-extrabold text-gold-400">95%</div>
              <div className="text-xs text-gray-400 leading-normal font-sans">
                Average client satisfaction rate secured through <strong>annual performance audits</strong> and systematic quality monitoring.
              </div>
            </div>
          </div>
        </div>

        {/* Value List Grid (Lower Row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-16 border-t border-gold-500/10">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="flex flex-col space-y-3 p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded bg-gold-500/5 border border-gold-500/15">
                    <Icon className="w-4 h-4 text-gold-400" />
                  </div>
                  <h4 className="font-display font-medium text-sm tracking-wide text-white uppercase">{val.title}</h4>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed pl-1">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
