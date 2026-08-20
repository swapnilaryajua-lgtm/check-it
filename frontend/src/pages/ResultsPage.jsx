import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getJob } from '../api';
import { motion } from 'framer-motion';
import RiskChatbot from '../components/RiskChatbot';

export default function ResultsPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chatbotOpen, setChatbotOpen] = useState(false);

  useEffect(() => {
    fetchJob();
    const interval = setInterval(() => {
      fetchJob();
    }, 5000);
    return () => clearInterval(interval);
  }, [jobId]);

  const fetchJob = async () => {
    try {
      const res = await getJob(jobId);
      setJob(res.data);
      if (res.data.status === 'completed' || res.data.status === 'failed') {
        setLoading(false);
      }
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
      console.error(err);
      setLoading(false);
    }
  };

  if (loading || !job) {
    return (
      <div className="flex flex-col min-h-screen bg-mesh items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-deep to-transparent opacity-80 z-0"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10 glass-panel p-12 rounded-3xl"
        >
          <div className="relative w-24 h-24 mb-8 mx-auto">
             <svg className="absolute inset-0 w-full h-full text-secondary-container animate-[spin_3s_linear_infinite]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 100 100">
               <circle cx="50" cy="50" r="48" strokeDasharray="80 20 40 60"></circle>
             </svg>
             <span className="material-symbols-outlined text-4xl text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse">radar</span>
          </div>
          <h2 className="font-headline-md text-2xl text-white mb-2">Decrypting Results</h2>
          <p className="font-mono-data text-white/50 text-xs tracking-widest uppercase">Please stand by...</p>
        </motion.div>
      </div>
    );
  }

  const score = job.risk_score || 0;
  const isHighRisk = score >= 70;
  const isMedRisk = score >= 40 && score < 70;
  const isLowRisk = score < 40;
  
  const riskColor = isHighRisk ? '#E11D48' : isMedRisk ? '#FFBF00' : '#10B981';
  const riskLabel = isHighRisk ? 'Likely AI-Generated' : isMedRisk ? 'Suspicious' : 'Authentic Media';
  const strokeDashoffset = 125.6 * (1 - score / 100);
  const rotation = -90 + (score / 100) * 180;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
            <Link to="/upload" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">Detection</Link>
            <Link to="/dashboard" className="font-label-caps text-sm tracking-widest text-secondary-container relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-secondary-container">My Reports</Link>
            <Link to="/how-it-works" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">How It Works</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/dashboard" aria-label="User profile" className="text-white hover:text-secondary-container transition-colors flex items-center bg-white/10 p-2 rounded-full backdrop-blur-md">
            <span className="material-symbols-outlined text-2xl">account_circle</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-16 px-6 md:px-12 flex flex-col items-center relative z-10">
        
        <motion.div 
          className="w-full max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Header & Disclaimer */}
          <motion.div variants={itemVariants} className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="inline-block mb-3 px-3 py-1 rounded-full glass-panel-light text-[10px] font-mono-data tracking-widest text-secondary-container border border-secondary-container/30 uppercase">
                Analysis Complete
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">Detection Results</h1>
              <p className="font-mono-data text-white/50 text-sm tracking-wider">ID: {jobId.substring(0, 12).toUpperCase()} // {new Date(job.created_at).toLocaleString()}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 w-full md:w-auto justify-start md:justify-end">
              <button onClick={() => setChatbotOpen(true)} className="flex-1 md:flex-none bg-status-risk-high/10 border border-status-risk-high/30 text-white font-label-caps text-xs tracking-wider px-6 py-4 rounded-xl hover:bg-status-risk-high/20 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(225,29,72,0.15)]">
                <span className="material-symbols-outlined text-lg text-status-risk-high">support_agent</span>
                COULD THIS BE USED AGAINST YOU?
              </button>
              <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none glass-panel-light text-white font-label-caps text-xs tracking-wider px-6 py-4 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border border-white/20">
                <span className="material-symbols-outlined text-lg">gavel</span>
                FILE REPORT
              </a>
              <button onClick={() => window.print()} className="flex-1 md:flex-none bg-secondary-container text-surface-deep font-label-caps text-xs font-bold tracking-wider px-6 py-4 rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(144,239,239,0.3)]">
                <span className="material-symbols-outlined text-lg">download</span>
                EXPORT PDF
              </button>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="mb-8">
            <div className="glass-panel border-status-risk-high/40 bg-status-risk-high/10 flex items-center p-4 rounded-xl relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-status-risk-high"></div>
              <span className="material-symbols-outlined text-status-risk-high mx-4">warning</span>
              <p className="font-body-sm text-white/80">This result is an indicative AI assessment and is not certified legal evidence. Always combine with forensic review.</p>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Target & Breakdown */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Media Preview Box */}
              <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 relative overflow-hidden">
                <h2 className="text-2xl font-headline-md font-semibold text-white mb-6">Target Asset</h2>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  
                  {/* Image Display */}
                  <div className="w-full md:w-5/12 aspect-square md:aspect-auto md:min-h-[250px] glass-panel rounded-2xl overflow-hidden relative flex items-center justify-center border border-white/10 group">
                    {job.media_type === 'image' ? (
                      <>
                        <img 
                          src={`http://localhost:9000/checkit-uploads/${job.job_id}`} 
                          alt="Uploaded media" 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                          <span className="font-mono-data text-xs text-white uppercase tracking-widest">{job.filename}</span>
                        </div>
                      </>
                    ) : null}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 p-4 text-center" style={{ display: job.media_type !== 'image' ? 'flex' : 'none' }}>
                      <span className="material-symbols-outlined text-6xl mb-4">{job.media_type === 'video' ? 'movie' : job.media_type === 'audio' ? 'audio_file' : 'image'}</span>
                      <span className="font-mono-data text-xs tracking-widest uppercase break-all">{job.filename || 'media file'}</span>
                    </div>
                  </div>
                  
                  {/* Explanation text */}
                  <div className="w-full md:w-7/12 flex flex-col h-full">
                    <h3 className="font-label-caps text-xs text-white/50 uppercase tracking-widest mb-3">Model Conclusion</h3>
                    <div className="p-6 glass-panel-light rounded-2xl flex-grow border border-white/5 relative">
                      <span className="material-symbols-outlined absolute top-4 right-4 text-4xl text-white/5 font-light">format_quote</span>
                      <p className="font-body-lg text-white/90 leading-relaxed relative z-10">
                        {job.explanation || (job.status === 'completed' ? `The neural engine analyzed "${job.filename}" for synthetic artifacts. Based on deep biometric inspection and context framing, this media is flagged as ${riskLabel.toLowerCase()}.` : 'Analysis running on backend...')}
                      </p>
                      
                      {job.status === 'processing' && (
                        <div className="mt-6 flex items-center gap-3 text-secondary-container">
                          <span className="material-symbols-outlined animate-spin">sync</span>
                          <span className="font-mono-data text-xs tracking-widest uppercase">GPU Processing</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Signals Breakdown */}
              <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8">
                <h2 className="text-2xl font-headline-md font-semibold text-white mb-6">Signals Breakdown</h2>
                <div className="space-y-4">
                  {isHighRisk && (
                    <div className="p-5 glass-panel border-status-risk-high/30 bg-status-risk-high/10 rounded-2xl flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-status-risk-high/20 flex items-center justify-center text-status-risk-high flex-shrink-0">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                      </div>
                      <div>
                        <p className="font-headline-sm text-lg font-semibold text-white mb-1">High confidence AI artifacts detected</p>
                        <p className="font-body-sm text-white/60">The model found significant patterns consistent with synthetic generation, typically seen in diffusion or GAN architectures.</p>
                      </div>
                    </div>
                  )}
                  {isLowRisk && job.status === 'completed' && (
                    <div className="p-5 glass-panel border-status-risk-low/30 bg-status-risk-low/10 rounded-2xl flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-status-risk-low/20 flex items-center justify-center text-status-risk-low flex-shrink-0">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      </div>
                      <div>
                        <p className="font-headline-sm text-lg font-semibold text-white mb-1">No major anomalies found</p>
                        <p className="font-body-sm text-white/60">The media's pixel distribution and noise floor appear consistent with authentic, camera-captured recordings.</p>
                      </div>
                    </div>
                  )}
                  <div className="p-5 glass-panel-light rounded-2xl flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 flex-shrink-0">
                      <span className="material-symbols-outlined">data_object</span>
                    </div>
                    <div>
                      <p className="font-headline-sm text-lg font-semibold text-white mb-1">Technical Metadata</p>
                      <p className="font-body-sm text-white/60">Asset classified as <span className="uppercase text-white font-mono-data">{job.media_type}</span>. Analyzed by Siglip2 neural engine.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Risk Gauge */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Massive Risk Score Card */}
              <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-full h-64 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
                
                <h2 className="text-xl font-headline-sm font-semibold text-white w-full text-left mb-8">AI Probability</h2>
                
                <div className="relative w-56 h-56 mb-8 mt-4">
                  {/* SVG Gauge */}
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50">
                    <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeLinecap="round" strokeWidth="8" />
                    
                    <motion.path 
                      d="M 10 50 A 40 40 0 0 1 90 50" 
                      fill="none" 
                      stroke="url(#gauge-gradient)" 
                      strokeDasharray="125.6" 
                      initial={{ strokeDashoffset: 125.6 }}
                      animate={{ strokeDashoffset: job.status === 'completed' ? strokeDashoffset : 125.6 }}
                      transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
                      strokeLinecap="round" 
                      strokeWidth="12" 
                      style={{ filter: 'drop-shadow(0 0 8px currentColor)' }}
                    />
                    <defs>
                      <linearGradient id="gauge-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="50%" stopColor="#FFBF00" />
                        <stop offset="100%" stopColor="#E11D48" />
                      </linearGradient>
                    </defs>
                    
                    {job.status === 'completed' && (
                      <motion.g 
                        initial={{ rotate: -90 }}
                        animate={{ rotate: rotation }}
                        transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
                        style={{ transformOrigin: '50px 50px' }}
                      >
                        <polygon fill="#ffffff" points="48,50 52,50 50,15" />
                        <circle cx="50" cy="50" fill="#ffffff" r="4" />
                      </motion.g>
                    )}
                  </svg>
                  <div className="absolute bottom-0 left-0 w-full text-center pb-2">
                    <motion.span 
                      className="font-display text-5xl font-bold tracking-tighter" 
                      style={{ color: riskColor }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      {job.status === 'completed' ? `${Math.round(score)}%` : '--%'}
                    </motion.span>
                  </div>
                </div>
                
                <h3 className="font-headline-md text-2xl text-white mb-2">{job.status === 'completed' ? riskLabel : 'Analysis Pending'}</h3>
                <p className="font-mono-data text-xs tracking-widest text-white/40 uppercase mb-8">
                  {job.confidence_interval ? `CONFIDENCE BAND: ±${Math.round((job.confidence_interval.upper - job.confidence_interval.lower)/2)}%` : 'Waiting for results...'}
                </p>

                {job.status === 'completed' && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                    className="w-full space-y-5 mt-auto pt-8 border-t border-white/10"
                  >
                    <div>
                      <div className="flex justify-between items-center font-label-caps text-xs tracking-wider mb-2">
                        <span className="text-white/60 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px]">visibility</span> VISUAL
                        </span>
                        <span className="font-bold text-white">{Math.round(score)}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1 overflow-hidden">
                        <motion.div 
                          className="h-full rounded-full" 
                          style={{ backgroundColor: riskColor }}
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{ duration: 1, delay: 1.2 }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center font-label-caps text-xs tracking-wider mb-2">
                        <span className="text-white/60 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px]">hearing</span> AUDIO
                        </span>
                        <span className="font-bold text-white/50">N/A</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1 overflow-hidden">
                        <div className="bg-white/20 h-full rounded-full w-0"></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
              </motion.div>
            </div>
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

      <RiskChatbot 
        jobId={jobId} 
        mediaType={job.media_type} 
        riskScore={score} 
        isOpen={chatbotOpen} 
        onClose={() => setChatbotOpen(false)} 
      />
    </div>
  );
}
