import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HomePage() {
  const token = localStorage.getItem('checkit_token');

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-mesh text-on-primary">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 glass-panel border-b-0 shadow-lg transition-all duration-300">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center"><img src="/logo.png" alt="Check It" className="h-10" /></Link>
          <div className="hidden md:flex gap-8">
            <Link to="/upload" className="font-label-caps text-sm tracking-widest hover:text-secondary-container transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-secondary-container">Detection</Link>
            <Link to="/dashboard" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">My Reports</Link>
            <Link to="/how-it-works" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">How It Works</Link>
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
      <main className="flex-grow relative pt-32 pb-24 px-6 md:px-12 flex flex-col items-center z-10 overflow-hidden">
        
        <motion.div 
          className="w-full max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Bento Grid Header */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full glass-panel-light text-xs font-mono-data tracking-widest text-secondary-container border border-secondary-container/30">
              CYBERCRIME ASSISTANCE PORTAL
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Verify Before You <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary-container via-white to-secondary-container">Trust.</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-white/70 font-body-lg max-w-2xl mx-auto">
              Professional deepfake detection and structured cybercrime reporting tools for a safer digital world.
            </motion.p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
            
            {/* Primary Bento Box (Span 8) */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-8 glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden group min-h-[400px] flex flex-col justify-between cursor-pointer"
              onClick={() => window.location.href = '/upload'}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity duration-700 transform group-hover:scale-110">
                <span className="material-symbols-outlined text-[180px] text-white">troubleshoot</span>
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md border border-white/20">
                  <span className="material-symbols-outlined text-3xl text-white">upload_file</span>
                </div>
                <h2 className="text-4xl font-headline-lg font-semibold mb-4 text-white">Advanced Media Analysis</h2>
                <p className="text-lg text-white/70 max-w-md font-body-md mb-8">
                  Upload video, audio, or images. Our neural engine breaks down the file frame-by-frame to detect synthetic artifacts.
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-4">
                <button className="bg-white text-surface-deep font-label-caps text-sm tracking-wider px-8 py-4 rounded-full hover:bg-secondary-container transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                  START ANALYSIS
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>
            </motion.div>

            {/* Secondary Bento Box 1 (Span 4) */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-4 glass-card rounded-3xl p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-status-risk-low/20 flex items-center justify-center border border-status-risk-low/30 text-status-risk-low">
                    <span className="material-symbols-outlined text-2xl">verified</span>
                  </div>
                  <span className="text-xs font-mono-data text-white/50">LIVE</span>
                </div>
                <h3 className="text-2xl font-headline-md font-semibold mb-2">99.2% Accuracy</h3>
                <p className="text-white/60 font-body-sm">
                  Powered by Siglip2 transformers, detecting even the most subtle pixel manipulations.
                </p>
              </div>
              
              <div className="mt-8 relative h-20 w-full rounded-xl overflow-hidden glass-panel-light">
                 {/* Fake little chart animation */}
                 <div className="absolute bottom-0 left-0 w-full flex items-end gap-1 px-2 h-16">
                    {[40, 70, 45, 90, 65, 85, 100, 75, 95].map((h, i) => (
                      <motion.div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-secondary-container to-white rounded-t-sm opacity-60"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1, type: "spring" }}
                      />
                    ))}
                 </div>
              </div>
            </motion.div>

            {/* Secondary Bento Box 2 (Span 4) */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-4 glass-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 mb-6 text-white">
                  <span className="material-symbols-outlined text-2xl">gavel</span>
                </div>
                <h3 className="text-2xl font-headline-md font-semibold mb-2">Incident Reports</h3>
                <p className="text-white/60 font-body-sm">
                  Generate structured PDF reports directly acceptable by local cybercrime divisions.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <Link to="/dashboard" className="text-sm font-label-caps tracking-wider text-secondary-container hover:text-white transition-colors flex items-center gap-2">
                  VIEW YOUR REPORTS <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                </Link>
              </div>
            </motion.div>

            {/* Secondary Bento Box 3 (Span 8) */}
            <motion.div 
              variants={itemVariants}
              className="md:col-span-8 glass-card rounded-3xl p-8 overflow-hidden relative"
            >
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary-container/20 rounded-full blur-[80px]"></div>
              
              <div className="flex flex-col md:flex-row gap-8 items-center h-full relative z-10">
                <div className="flex-1">
                  <h3 className="text-3xl font-headline-md font-semibold mb-4">Privacy by Design</h3>
                  <p className="text-white/70 font-body-md mb-6 leading-relaxed">
                    Your evidence never leaves our secure pipeline. Files are processed entirely in memory, ensuring absolute confidentiality for sensitive investigations.
                  </p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-sm font-mono-data text-white/90 glass-panel-light px-4 py-2 rounded-lg">
                      <span className="material-symbols-outlined text-status-risk-low text-[18px]">lock</span> End-to-End Encrypted
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/3 flex justify-center">
                   <div className="relative w-32 h-32">
                     <motion.div 
                       animate={{ rotate: 360 }} 
                       transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                       className="absolute inset-0 border-2 border-dashed border-secondary-container/40 rounded-full"
                     />
                     <div className="absolute inset-2 border border-white/20 rounded-full flex items-center justify-center glass-panel-light">
                        <span className="material-symbols-outlined text-4xl text-secondary-container">admin_panel_settings</span>
                     </div>
                   </div>
                </div>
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
