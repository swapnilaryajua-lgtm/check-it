import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HowItWorksPage() {
  const token = localStorage.getItem('checkit_token');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-mesh text-on-primary overflow-x-hidden">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 glass-panel border-b-0 shadow-lg transition-all duration-300">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center"><img src="/logo.png" alt="Check It" className="h-10" /></Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/upload" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">Detection</Link>
            <Link to="/dashboard" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">My Reports</Link>
            <Link to="/how-it-works" className="font-label-caps text-sm tracking-widest text-secondary-container relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-secondary-container">How It Works</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          {token ? (
            <Link to="/dashboard" aria-label="User profile" className="text-white hover:text-secondary-container transition-colors flex items-center bg-white/10 p-2 rounded-full backdrop-blur-md">
              <span className="material-symbols-outlined text-2xl">account_circle</span>
            </Link>
          ) : (
            <Link to="/login" className="bg-white text-surface-deep px-6 py-2.5 rounded-full text-sm font-bold hover:bg-secondary-container transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]">Sign In</Link>
          )}
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow pt-32 pb-16 px-6 md:px-12 flex flex-col items-center relative z-10 w-full">
        <motion.div 
          className="w-full max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Header Section */}
          <motion.header variants={itemVariants} className="mb-12 max-w-3xl">
            <div className="inline-block mb-3 px-3 py-1 rounded-full glass-panel-light text-[10px] font-mono-data tracking-widest text-secondary-container border border-secondary-container/30 uppercase">
              Technology Overview
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">The Check It Protocol</h1>
            <p className="font-body-lg text-white/60 leading-relaxed">
              A transparent overview of how we detect synthetic media, the current benchmarks of our neural models, and our unwavering commitment to your data privacy. Understanding the limits of technology is the first step to digital trust.
            </p>
          </motion.header>
          
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
            
            {/* What We Detect - Large Feature Box (Span 8) */}
            <motion.div variants={itemVariants} className="md:col-span-8 glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                <span className="material-symbols-outlined text-[150px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>policy</span>
              </div>
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-secondary-container/20 border border-secondary-container/30 flex items-center justify-center text-secondary-container">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                </div>
                <h2 className="text-3xl font-headline-md font-semibold text-white">What We Detect</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
                <div className="p-6 glass-panel-light rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 mb-4 border border-white/10">
                    <span className="material-symbols-outlined text-xl">face</span>
                  </div>
                  <h3 className="text-lg font-headline-sm font-semibold text-white mb-2">Deepfakes</h3>
                  <p className="text-sm font-body-sm text-white/60 leading-relaxed">Facial manipulation, face swapping, and AI-generated personas in video media.</p>
                </div>
                <div className="p-6 glass-panel-light rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 mb-4 border border-white/10">
                    <span className="material-symbols-outlined text-xl">graphic_eq</span>
                  </div>
                  <h3 className="text-lg font-headline-sm font-semibold text-white mb-2">Voice Clones</h3>
                  <p className="text-sm font-body-sm text-white/60 leading-relaxed">Synthetic audio generation and voice conversion attempting to impersonate individuals.</p>
                </div>
                <div className="p-6 glass-panel-light rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 mb-4 border border-white/10">
                    <span className="material-symbols-outlined text-xl">image</span>
                  </div>
                  <h3 className="text-lg font-headline-sm font-semibold text-white mb-2">Synthetic Images</h3>
                  <p className="text-sm font-body-sm text-white/60 leading-relaxed">Completely AI-generated images or heavily manipulated photographs altering context.</p>
                </div>
              </div>
            </motion.div>
            
            {/* Known Limitations - Sidebar Box (Span 4) */}
            <motion.div variants={itemVariants} className="md:col-span-4 glass-panel border border-status-risk-high/20 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-status-risk-high/10 to-transparent pointer-events-none"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-status-risk-high/20 flex items-center justify-center text-status-risk-high">
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                </div>
                <h3 className="text-xl font-headline-sm font-semibold text-white">Known Limitations</h3>
              </div>
              <ul className="space-y-5 relative z-10">
                <li className="flex gap-4 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-white/5 text-white/50">
                    <span className="material-symbols-outlined text-[16px]">blur_on</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-xs tracking-wider text-white mb-1">Low Resolution Media</p>
                    <p className="font-body-sm text-xs text-white/50 leading-relaxed">Compression artifacts and low pixel density significantly reduce detection confidence.</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-white/5 text-white/50">
                    <span className="material-symbols-outlined text-[16px]">light_mode</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-xs tracking-wider text-white mb-1">Extreme Lighting</p>
                    <p className="font-body-sm text-xs text-white/50 leading-relaxed">Harsh shadows or overexposure can mask synthetic generation traces in video.</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="mt-1 p-1.5 rounded-lg bg-white/5 text-white/50">
                    <span className="material-symbols-outlined text-[16px]">update</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-xs tracking-wider text-white mb-1">Zero-Day Models</p>
                    <p className="font-body-sm text-xs text-white/50 leading-relaxed">Brand new generative architectures may briefly evade detection until our models update.</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Model Accuracy - Tall Box (Span 6) */}
            <motion.div variants={itemVariants} className="md:col-span-6 glass-card rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary-container/10 rounded-full blur-[60px] pointer-events-none"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
                </div>
                <h2 className="text-2xl font-headline-md font-semibold text-white">Model Accuracy Benchmarks</h2>
              </div>
              <p className="font-body-sm text-white/60 mb-8 relative z-10 leading-relaxed">
                Our detection models are continuously trained on the latest generative AI artifacts. While highly effective, they provide a probability score rather than an absolute binary decision.
              </p>
              
              <div className="space-y-6 relative z-10">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-caps text-xs tracking-wider text-white">Video Analysis (Face & Temporal)</span>
                    <span className="font-mono-data text-sm font-bold text-secondary-container">94.2%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '94.2%' }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-secondary-container rounded-full"></motion.div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-caps text-xs tracking-wider text-white">Audio Forensics (Voice Cloning)</span>
                    <span className="font-mono-data text-sm font-bold text-secondary-container">91.8%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '91.8%' }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-secondary-container rounded-full"></motion.div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-label-caps text-xs tracking-wider text-white">Static Image Generation</span>
                    <span className="font-mono-data text-sm font-bold text-secondary-container">96.5%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '96.5%' }} transition={{ duration: 1, delay: 0.6 }} className="h-full bg-secondary-container rounded-full"></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Privacy Commitment - Wide Box (Span 6) */}
            <motion.div variants={itemVariants} className="md:col-span-6 glass-panel bg-white/5 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center">
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 blur-[40px] rounded-full"></div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-surface-deep shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield_locked</span>
                </div>
                <h3 className="text-3xl font-headline-md font-semibold text-white">Our Commitment</h3>
              </div>
              <p className="font-body-md text-white/70 mb-8 relative z-10 leading-relaxed max-w-lg">
                We operate on a strict privacy-first architecture. Check It analyzes metadata and structural patterns, not personal identities. Your evidence never leaves our secure memory pipeline.
              </p>
              <div className="glass-panel-light rounded-xl p-5 border border-white/10 relative z-10 max-w-lg">
                <p className="font-mono-data text-sm tracking-wide text-secondary-container flex items-center gap-3 font-bold mb-2">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  Zero Retention Policy
                </p>
                <p className="font-body-sm text-white/50 pl-8 leading-relaxed">
                  Uploaded media is purged immediately after the analysis report is generated. We do not train our models on your submissions.
                </p>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 glass-panel border-t border-white/10 z-10 relative">
        <div className="flex flex-col gap-2">
          <p className="font-body-sm text-white/60">© 2026 Check It. Official Cybercrime Assistance Portal.</p>
        </div>
        <div className="flex gap-8 md:justify-end items-start">
          <div className="flex flex-col gap-3">
            <a className="font-label-caps text-xs tracking-wider text-secondary-container hover:text-white transition-colors" href="#">Crisis Helpline</a>
            <a className="font-label-caps text-xs tracking-wider text-white/50 hover:text-white transition-colors" href="#">Cybercrime.gov.in</a>
          </div>
          <div className="flex flex-col gap-3">
            <a className="font-label-caps text-xs tracking-wider text-white/50 hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="font-label-caps text-xs tracking-wider text-white/50 hover:text-white transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
