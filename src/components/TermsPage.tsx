import React from 'react';
import { Shield, Hammer, FileText, Check, AlertTriangle, ChevronRight } from 'lucide-react';

export default function TermsPage() {
  return (
    <section id="terms-of-service-section" className="py-24 bg-navy-950 relative overflow-hidden min-h-screen text-left">
      {/* Decorative vectors */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="border-b border-gold-500/10 pb-8 mb-12">
          <div className="flex items-center space-x-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest mb-3">
            <FileText className="w-4 h-4" />
            <span>Corporate Engagement Terms</span>
          </div>
          <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-mono">
            LAST REVISED DATE: May 23, 2026 &bull; REGULATED COMPLIANCE
          </p>
        </div>

        {/* Document Content Blocks */}
        <div id="terms-document-root" className="space-y-8 text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
          
          <div className="p-5 bg-navy-900/60 rounded-xl border border-gold-500/10 flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-gray-400 leading-normal">
              Please inspect these terms of service meticulously before engaging with <strong>INTACTO YA LLC</strong> for strategic digital, design, search, or code operations. Accessing our portals or approving quotes implies consent to these terms.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              1. Website Usage and Scope
            </h2>
            <p>
              Your access to and use of this website, case studies, analytical briefings, and consultation interfaces is subject strictly to these terms. Unauthorized scraping, automated API stress-testing, or distributing malicious payloads within our domains is strictly prohibited.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              2. Intellectual Property Rights
            </h2>
            <p>
              The complete original content on this portal—including graphics assets, case benchmarks, text files, custom React designs, logos, and the INTACTO YA LLC trade code — belongs exclusively to INTACTO YA LLC. You are prohibited from copy-pasting, white-labeling, or repurposing our designs or trademarks without written enterprise approval.
            </p>
            <p>
              Upon successful project finalization, custom codes, visual logos, and branding assets engineered specifically for clients are transferred fully to client ownership in accordance with specific project contracts.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              3. Project Engagement & Milestone terms
            </h2>
            <p>
              Strategic development, SEO optimization, and branding campaigns require signed creative contracts and technical briefs. Our execution phases flow systematically in line with our 5-phase Growth Timeline model:
            </p>
            <ul className="space-y-2 pl-4">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Discovery & technical audits initiate upon agreement execution.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Design mockups and code prototypes require client sign-off before proceeding.</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Modifications outside the agreed scope are subject to supplementary work rates.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-450 border-gold-400 pl-4">
              4. Invoicing and Payment Schedule
            </h2>
            <p>
              Except as explicitly defined in custom engagement contracts, our standard payment terms stipulate a <strong>50% upfront design commitment deposit</strong>. The remaining 50% balance is invoiced upon final compilation and code deployment. Outstanding balances must be settled in full prior to code handovers or domain configurations.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              5. Liability Limitations & Warranty
            </h2>
            <p>
              INTACTO YA LLC strives to deliver high-performing codes and search enginevisibility, but cannot guarantee secondary algorithms or future search policy adjustments.
            </p>
            <p>
              To the maximum extent permitted by Montana state law, INTACTO YA LLC is not liable for secondary damages, traffic declines, or loss of revenues arising from platform operations or third-party web configurations.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide border-l-2 border-gold-400 pl-4">
              6. Governing State Jurisdiction
            </h2>
            <p>
              These Terms of Service and any strategic project contracts are governed and regulated in accordance with the laws of the **State of Montana, USA**, without reference to its conflict of law provisions. Any legal disputes are regulated in competent courts in Missoula or Kalispell, Montana.
            </p>
          </div>

        </div>

        {/* Corporate bottom identifiers */}
        <div className="mt-16 pt-8 border-t border-gold-500/10 text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            For any statutory inquiries, get in touch with our legal office directly.
          </p>
          <a
            href="mailto:connect@intactoya.com"
            className="text-gold-400 hover:underline font-semibold font-mono"
          >
            connect@intactoya.com
          </a>
        </div>

      </div>
    </section>
  );
}
