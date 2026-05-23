import React from 'react';
import { Shield, Lock, Eye, CheckCircle2, ChevronRight, FileText } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <section id="privacy-policy-section" className="py-24 bg-navy-950 relative overflow-hidden min-h-screen text-left">
      {/* Decorative vector */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="border-b border-gold-500/10 pb-8 mb-12">
          <div className="flex items-center space-x-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest mb-3">
            <Shield className="w-4 h-4" />
            <span>Corporate Compliance Document</span>
          </div>
          <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-mono">
            ESTABLISHED DATE: May 23, 2026 &bull; VERSION 2.0
          </p>
        </div>

        {/* Document Content Blocks */}
        <div id="privacy-document-root" className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
          
          <div className="p-5 bg-navy-900/60 rounded-xl border border-gold-500/10 flex items-start space-x-3">
            <Lock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-gray-400 leading-normal">
              At <strong>INTACTO YA LLC</strong>, secure processing and strict preservation of user credentials and project specifications are paramount values. This document details our active collection policies and user rights parameters.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              1. Information We Collect
            </h2>
            <p>
              We obtain business metrics and individual details when you voluntarily pitch projects via our consultation forms or register for briefings. This data can comprise:
            </p>
            <ul className="space-y-2 pl-4">
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Personal & organization identity parameters (Name, corporate titles, state coordinate branches).</span>
              </li>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Contact channels (Business telephone numbers, electronic mail configurations).</span>
              </li>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Operational details (Existing web metrics, budget scale allocations, project milestone pitches).</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              2. Cookie Protocols & Analytics
            </h2>
            <p>
              We utilize cookies, system pixels, and local storage keys to optimize visual responsiveness and track engagement metrics securely. These utilities gather web patterns, viewport sizes, and traffic channels via modern dashboard controllers (such as Google Analytics and tag monitors).
            </p>
            <p>
              You can disable cookie structures via your individual browser parameters, though certain glassmorphism and real-time state features may experience visual rendering restrictions.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              3. Processing Objectives & Security
            </h2>
            <p>
              INTACTO YA LLC processes your gathered parameters strictly for the following purposes:
            </p>
            <ul className="space-y-2 pl-4">
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>To structure tailored web models, SEO frameworks, or marketing quotes.</span>
              </li>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>To coordinate live communication regarding queued project deadlines.</span>
              </li>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 text-gold-400 shrink-0" />
                <span>To preserve organic site performance and secure against hostile network entries.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              4. User Rights and Controls
            </h2>
            <p>
              Regardless of your geographic location, you retain ownership of your submitted data. You have the right to request comprehensive reports on your stored parameters, prompt corrections of errors, or complete files wiping from our secure archives.
            </p>
            <p>
              To exercise these controls, submit a data audit request direct to our compliance mailbox at: <a href="mailto:connect@intactoya.com" className="text-gold-400 font-semibold hover:underline">connect@intactoya.com</a>.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              5. Strategic Modifications
            </h2>
            <p>
              INTACTO YA LLC may periodically modify this Privacy Policy to reflect changing state regulations, core technology shifts, or corporate coordinates expansions. Any adjustments will automatically update on this page with revised established dates.
            </p>
          </div>

        </div>

        {/* Corporate contact cards footer inside page */}
        <div className="mt-16 pt-8 border-t border-gold-500/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-4 bg-navy-900 border border-gold-500/5 rounded-xl">
            <strong className="block text-gold-400 text-xs uppercase font-mono tracking-widest mb-1">Corporate HQ Registration</strong>
            <p className="text-xs text-gray-400 leading-relaxed font-mono">
              INTACTO YA LLC<br />
              1001 S MAIN ST, STE 600<br />
              KALISPELL, MT 59901-1498, USA
            </p>
          </div>
          <div className="p-4 bg-navy-900 border border-gold-500/5 rounded-xl">
            <strong className="block text-gold-400 text-xs uppercase font-mono tracking-widest mb-1">Data protection controller</strong>
            <p className="text-xs text-gray-400 leading-relaxed">
              INTACTO YA LLC Compliance Operations<br />
              Email: connect@intactoya.com<br />
              Hepline: +1 (406) 555-0190
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
