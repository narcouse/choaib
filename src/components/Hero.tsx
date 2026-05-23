import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Code, Megaphone, TrendingUp, Cpu, Compass, Play } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Cinematic slideshow background images representing our core services
  const slides = [
    {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
      alt: 'INTACTO YA LLC Website Dev and code compilation screenshot',
      label: 'Web Development Engine'
    },
    {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop',
      alt: 'INTACTO YA LLC Digital Marketing analytics dashboard platform overview',
      label: 'Data Analytics & Marketing'
    },
    {
      url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop',
      alt: 'INTACTO YA LLC Brand Identity Typography and Design Guide assets',
      label: 'Brand Strategy Mastery'
    },
    {
      url: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=1600&auto=format&fit=crop',
      alt: 'INTACTO YA LLC Creative design meetings and client growth wireframing',
      label: 'Strategy & Growth Solutions'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="hero-section" className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      
      {/* Background Slideshow Layer */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-[1500s] ease-out ${
              currentSlide === idx ? 'opacity-30 scale-105' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          >
            <img
              src={slide.url}
              alt={slide.alt}
              className="w-full h-full object-cover filter brightness-[0.25] contrast-[1.10] saturate-[0.85]"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
        {/* Dynamic Dark Radial Gradient Mask to focus light to the center and bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent z-1" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-navy-950/40 to-navy-950 z-1" />
      </div>

      {/* Animated Floating Ambient Spotlights / Glowing effects */}
      <div className="absolute inset-x-0 top-0 h-[40vh] bg-gradient-to-b from-gold-500/10 to-transparent blur-[80px] pointer-events-none z-1" />
      
      <div className="absolute -top-40 -left-45 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px] animate-float-slow pointer-events-none z-1" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] rounded-full bg-gold-400/5 blur-[150px] animate-float-delayed pointer-events-none z-1" />

      {/* Tech-accented Grid Overlay (Highly discrete premium design lines) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(181,141,61,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(181,141,61,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-1" />

      {/* Main Content Interface Card */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center flex flex-col items-center">
        
        {/* Flag Note / Intro Sparkle */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500/10 to-gold-600/5 border border-gold-400/20 rounded-full px-4 py-1.5 mb-8 md:mb-10 transform scale-95 md:scale-100 hover:border-gold-400/40 transition-colors duration-300">
          <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold tracking-widest text-gold-300 uppercase">
            INTACTO YA LLC &bull; Creative Scale Engine
          </span>
        </div>

        {/* Cinematic Headline */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] max-w-5xl mb-6 text-white text-shadow-xl">
          Build Your Digital Future <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 drop-shadow-sm font-extrabold relative">
            with INTACTO YA LLC
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
          </span>
        </h1>

        {/* Cinematic Subtitle */}
        <p className="font-sans text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mb-12 font-light">
          INTACTO YA LLC helps businesses grow online through custom websites, smart digital marketing, branding, SEO, and creative digital strategies.
        </p>

        {/* Action Button Suite */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-display text-sm font-bold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 transition-all duration-300 shadow-xl shadow-gold-500/10 hover:shadow-gold-500/40 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4 text-navy-950" />
          </button>

          <button
            onClick={() => onNavigate('services')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-display text-sm font-semibold uppercase tracking-wider text-white bg-navy-900 border border-gold-400/20 hover:border-gold-400/50 hover:bg-gold-500/5 transition-all duration-300 backdrop-blur-md transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Our Services</span>
          </button>
        </div>

        {/* Floating Concept Indicators */}
        <div className="hidden lg:grid grid-cols-4 gap-6 w-full max-w-4xl mt-20 border-t border-gold-500/10 pt-8">
          {[
            { idx: 0, text: 'Custom Web Code', icon: Code },
            { idx: 1, text: 'Marketing Funnels', icon: Megaphone },
            { idx: 2, text: 'Brand Architectures', icon: Cpu },
            { idx: 3, text: 'Organic SEO Domains', icon: TrendingUp }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                onClick={() => setCurrentSlide(item.idx)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-300 border ${
                  currentSlide === item.idx
                    ? 'bg-gold-500/10 border-gold-500/40 text-gold-300 shadow-md shadow-gold-500/5'
                    : 'bg-navy-900/45 border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <div className={`p-1.5 rounded ${currentSlide === item.idx ? 'bg-gold-500/25' : 'bg-navy-950'}`}>
                  <Icon className="w-4 h-4 text-gold-400" />
                </div>
                <span className="font-display font-medium text-xs tracking-wider uppercase text-left">{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cinematic Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentSlide === idx ? 'bg-gold-400 w-8' : 'bg-gray-600 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
