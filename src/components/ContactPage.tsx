import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Globe,
  Compass,
  ArrowRight
} from 'lucide-react';

export default function ContactPage() {
  const [activeBranch, setActiveBranch] = useState<'kalispell' | 'missoula'>('kalispell');
  
  // Form Status States
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Web Development',
    budget: '$10k - $25k',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Office Branch specifications
  const branches = {
    kalispell: {
      title: 'Kalispell HQ Office',
      street: '1001 S MAIN ST',
      suite: 'STE 600',
      city: 'KALISPELL, MT 59901-1498',
      country: 'USA',
      mapUrl: 'https://maps.google.com/maps?q=1001%20S%20MAIN%20ST%20STE%20600%20KALISPELL%20MT&t=m&z=14&output=embed&iwloc=near'
    },
    missoula: {
      title: 'Missoula Office',
      street: '127 N HIGGINS AVE',
      suite: 'STE 307D #2493',
      city: 'MISSOULA, MT 59802',
      country: 'USA',
      mapUrl: 'https://maps.google.com/maps?q=127%20N%20HIGGINS%20AVE%20STE%20307D%20MISSOULA%20MT&t=m&z=14&output=embed&iwloc=near'
    }
  };

  // Form Submission handles
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setErrorMsg('Please specify all required fields (Name, Email, Message).');
      return;
    }
    
    setErrorMsg('');
    setIsSubmitting(true);
    
    // Simulate luxury API handshake
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <section id="contact-page-module" className="py-24 bg-navy-950 relative overflow-hidden min-h-screen">
      
      {/* Decorative gradient spot elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Strategic Consultation
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            Ready to grow your business online? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1 leading-normal">
              Contact INTACTO YA LLC today and let’s build something powerful.
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            Get in touch to arrange an architectural positioning call. Tell us about your operational goals and secure a tailored code and search optimization blueprint.
          </p>
        </div>

        {/* Dual column configuration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Column A: Contact Coordinates & Maps (Cols 1-5) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Quick Connections Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gold-500/10">
              <h3 className="font-display font-semibold text-lg text-white mb-6 uppercase tracking-wider text-gold-400 font-mono text-xs">
                Direct Coordinates
              </h3>

              <div className="space-y-6">
                
                {/* Email link */}
                <a
                  href="mailto:connect@intactoya.com"
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gold-500/5 border border-transparent hover:border-gold-500/15 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <span className="block text-gray-500 font-mono text-[9px] uppercase tracking-widest leading-none mb-1">Electronic Mail</span>
                    <span className="text-gray-200 text-sm sm:text-base font-semibold">connect@intactoya.com</span>
                  </div>
                </a>

                {/* Phone link */}
                <a
                  href="tel:+14065550190"
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gold-500/5 border border-transparent hover:border-gold-500/15 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <span className="block text-gray-500 font-mono text-[9px] uppercase tracking-widest leading-none mb-1">Direct Helpline</span>
                    <span className="text-gray-200 text-sm sm:text-base font-semibold">+1 (406) 555-0190</span>
                  </div>
                </a>

                {/* Business Registration */}
                <div className="flex items-center space-x-4 p-3 text-left">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <span className="block text-gray-500 font-mono text-[9px] uppercase tracking-widest leading-none mb-1">Registered Entity</span>
                    <span className="text-gray-300 text-xs sm:text-sm">INTACTO YA LLC &bull; state of Montana</span>
                  </div>
                </div>

              </div>

              {/* Social Channels layout */}
              <div className="pt-6 mt-6 border-t border-gold-500/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 block mb-3">Secure Connections</span>
                <div className="flex items-center space-x-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn Enterprise profile' },
                    { icon: Twitter, label: 'Twitter Business feed' },
                    { icon: Instagram, label: 'Instagram Visual agency' }
                  ].map((soc, idx) => {
                    const Icon = soc.icon;
                    return (
                      <a
                        key={idx}
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="w-10 h-10 rounded-lg bg-navy-950 border border-gold-500/10 hover:border-gold-500 flex items-center justify-center text-gray-400 hover:text-gold-400 transition-colors"
                        aria-label={soc.label}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Montana Branch Address Maps Swapper */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gold-500/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-lg text-white uppercase tracking-wider text-gold-400 font-mono text-xs">
                  Montana Branches
                </h3>
                
                {/* Micro selector buttons */}
                <div className="flex space-x-1.5 bg-navy-950 p-1 rounded-lg border border-gold-500/5">
                  <button
                    onClick={() => setActiveBranch('kalispell')}
                    className={`px-3 py-1 text-[10px] font-mono uppercase rounded transition-colors ${
                      activeBranch === 'kalispell'
                        ? 'bg-gold-500 text-navy-950 font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Kalispell
                  </button>
                  <button
                    onClick={() => setActiveBranch('missoula')}
                    className={`px-3 py-1 text-[10px] font-mono uppercase rounded transition-colors ${
                      activeBranch === 'missoula'
                        ? 'bg-gold-500 text-navy-950 font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Missoula
                  </button>
                </div>
              </div>

              {/* Displaying active coordinates */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-gray-300 leading-relaxed font-sans">
                    <strong className="block text-white text-sm font-display mb-1">{branches[activeBranch].title}</strong>
                    {branches[activeBranch].street}<br />
                    {branches[activeBranch].suite && `${branches[activeBranch].suite}, `}{branches[activeBranch].city}<br />
                    {branches[activeBranch].country}
                  </div>
                </div>
              </div>

              {/* Embedded Dark Theme simulation IFrame */}
              <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gold-500/20 bg-navy-950">
                <iframe
                  title={`${branches[activeBranch].title} Google Location map`}
                  src={branches[activeBranch].mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter brightness-[0.7] contrast-[1.2] invert-[0.9] saturate-[0.5]"
                />
              </div>

            </div>

          </div>

          {/* Column B: Grand Luxury Interactive Form (Cols 6-12) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-gold-500/20 bg-navy-900/40 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-2xl pointer-events-none" />
              
              {/* Form Submitted state overlay */}
              {isSubmitted ? (
                <div className="py-12 text-center space-y-6 animate-fade-in text-left flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gold-500/10 border-2 border-gold-500 flex items-center justify-center mb-2 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-gold-400" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-white tracking-wide">
                    Transmission Achieved!
                  </h3>
                  <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formState.name}</strong>. Your project specification portfolio has been wired securely to the INTACTO YA LLC creative engine. One of our lead system architects will review your requirements and reach out within 4 hours.
                  </p>
                  
                  <div className="p-4 bg-navy-950 rounded-xl border border-gold-500/5 max-w-sm text-left text-xs font-mono text-gray-400 space-y-1.5 w-full">
                    <span className="text-gold-400 block font-bold mb-2 uppercase text-[10px]">&gt; Queued Specifications:</span>
                    <p>Client: {formState.name}</p>
                    <p>Format: {formState.projectType}</p>
                    <p>Scale Bracket: {formState.budget}</p>
                    <p>Secure Email: {formState.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: '', email: '', phone: '', projectType: 'Web Development', budget: '$10k - $25k', message: '' });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-lg font-display text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 focus:outline-none"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Form section title */}
                  <div className="text-left mb-8">
                    <div className="flex items-center space-x-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span>Requirements form</span>
                    </div>
                    <h3 className="font-display font-semibold text-xl sm:text-2xl text-white">
                      Pitch Your Project
                    </h3>
                  </div>

                  {/* Input Validation alert error */}
                  {errorMsg && (
                    <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-lg text-left">
                      {errorMsg}
                    </div>
                  )}

                  {/* Name + Email side row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="text-left space-y-2">
                      <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                        Full Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm text-white bg-navy-950 border border-gold-500/10 hover:border-gold-500/25 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                      />
                    </div>

                    <div className="text-left space-y-2">
                      <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                        Email Address <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm text-white bg-navy-950 border border-gold-500/10 hover:border-gold-500/25 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone + Project selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="text-left space-y-2">
                      <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        name="phone"
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (406) 555-0100"
                        className="w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm text-white bg-navy-950 border border-gold-500/10 hover:border-gold-500/25 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                      />
                    </div>

                    <div className="text-left space-y-2">
                      <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                        Requirements Format
                      </label>
                      <select
                        name="projectType"
                        value={formState.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm text-white bg-navy-950 border border-gold-500/10 hover:border-gold-500/25 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                      >
                        <option value="Web Development" className="bg-navy-950 text-white">Web Development</option>
                        <option value="Digital Marketing" className="bg-navy-950 text-white">Digital Marketing</option>
                        <option value="SEO Optimization" className="bg-navy-950 text-white">SEO Optimization</option>
                        <option value="Branding & Identity" className="bg-navy-950 text-white">Branding & Identity</option>
                        <option value="Content Creation" className="bg-navy-950 text-white">Content Creation</option>
                        <option value="Growth Strategy" className="bg-navy-950 text-white">Business Growth Strategy</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="text-left space-y-2">
                    <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                      Project Scale Budget Bracket
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['<$10k', '$10k - $25k', '$25k - $50k', '$50k+'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormState(p => ({ ...p, budget: b }))}
                          className={`py-2 px-3 text-xs uppercase text-center rounded-lg border transition-all duration-300 focus:outline-none ${
                            formState.budget === b
                              ? 'bg-gold-500/10 border-gold-400 text-gold-300 font-bold'
                              : 'bg-navy-950 border-gold-500/5 text-gray-400 hover:border-gold-500/15'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Copy */}
                  <div className="text-left space-y-2">
                    <label className="block text-gray-400 font-mono text-[10px] uppercase tracking-widest">
                      How Can We Transform Your Brand? <span className="text-gold-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      placeholder="Detail your digital dreams, key milestones, and existing challenges..."
                      className="w-full px-4 py-2.5 rounded-lg text-xs sm:text-sm text-white bg-navy-950 border border-gold-500/10 hover:border-gold-500/25 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                    />
                  </div>

                  {/* Submit Button Trigger */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl font-display text-sm font-bold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 hover:shadow-lg hover:shadow-gold-500/10 hover:from-gold-400 hover:to-gold-600 transition-all duration-300 transform active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-navy-950 border-t-transparent mr-2" />
                        <span>Transmitting Data...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Configuration</span>
                        <Send className="w-4 h-4 text-navy-950" />
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
