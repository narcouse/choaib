import React from 'react';
import { 
  Compass, 
  Users, 
  Settings, 
  Zap, 
  Shield, 
  TrendingUp, 
  Sparkles 
} from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: Compass,
      title: 'Creative Approach',
      badge: 'Bespoke Artistry',
      desc: 'We reject cookie-cutter formulas. We approach every digital canvas with critical human insights and custom design formulas.'
    },
    {
      icon: Users,
      title: 'Expert Developer Team',
      badge: 'Master Engineers',
      desc: 'Our specialists are vetted React, Vite, and technical search architects who maintain perfect clean-code standards.'
    },
    {
      icon: Settings,
      title: 'Custom Solutions',
      badge: 'Zero Boilerplate',
      desc: 'No themes, page-builders, or blocking widgets. INTACTO YA LLC designs everything from scratch to meet unique brand parameters.'
    },
    {
      icon: Zap,
      title: 'Modern Technology',
      badge: 'Edge Platforms',
      desc: 'We utilize state-of-the-art static-build platforms, robust API proxies, and optimized CDNs to deliver ultra-fast loads.'
    },
    {
      icon: Shield,
      title: 'Reliable Support',
      badge: 'Lighthouse Watch',
      desc: 'Around-the-clock systems monitoring, proactive code audits, and strategic maintenance packages mean absolute peace of mind.'
    },
    {
      icon: TrendingUp,
      title: 'Growth-Focused Strategy',
      badge: 'ROAS Engineering',
      desc: 'We align development milestones with concrete business metrics: user acquisition, click optimization, and customer value.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-navy-950 relative overflow-hidden">
      
      {/* Absolute decorative glow lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Why Choose Us Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Elite Quality Assurance
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            The INTACTO YA LLC <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1">
              Command Standard
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            We operate at a level of pixel and structural perfection that generic agencies cannot match, focusing strictly on high-impact luxury solutions.
          </p>
        </div>

        {/* Why Choose Us Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-2xl glass-panel border border-gold-500/5 bg-navy-900/40 hover:bg-navy-900/80 hover:border-gold-500/30 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Background active glow shimmer */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="space-y-6">
                  {/* Icon & Badge Row */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-500 shadow-md">
                      <Icon className="w-5 h-5 text-gold-400 group-hover:text-navy-950 transition-colors duration-500" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest bg-gold-500/5 text-gold-400 border border-gold-500/15 rounded-full px-2.5 py-1">
                      {pt.badge}
                    </span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-3">
                    <h3 className="font-display font-semibold text-lg text-white group-hover:text-gold-300 transition-colors duration-300">
                      {pt.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>

                {/* Accent Bottom Line */}
                <div className="w-12 h-[2px] bg-gold-500/20 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-gold-400 group-hover:to-transparent mt-8 transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Quality trust seal footer */}
        <div className="mt-16 text-center border border-gold-500/10 bg-navy-900/60 p-6 sm:p-8 rounded-2xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3 text-left">
            <div className="p-3 bg-gold-500/10 rounded-full border border-gold-500/20 shrink-0">
              <Sparkles className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <p className="font-display font-semibold text-white uppercase text-xs tracking-wider">Enterprise Guarantee</p>
              <p className="text-gray-400 text-xs">Our custom services are guaranteed to outperform baseline templates in page load speed and search index visibility metrics.</p>
            </div>
          </div>
          <p className="font-mono text-xs uppercase text-gold-400 font-bold tracking-widest bg-gold-400/5 px-4 py-2 border border-gold-400/20 rounded">
            99% Performance Vouched
          </p>
        </div>

      </div>
    </section>
  );
}
