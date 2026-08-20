import React, { useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { uploadMedia, getJob } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [jobId, setJobId] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
      setError('');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: 100 * 1024 * 1024,
    multiple: false,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.bmp', '.gif'],
      'video/*': ['.mp4', '.mov', '.avi', '.mkv', '.webm'],
      'audio/*': ['.wav', '.mp3', '.flac', '.ogg', '.m4a']
    }
  });

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setProgress(10);
    
    try {
      const res = await uploadMedia(file);
      setJobId(res.data.job_id);
      setProgress(40);
      
      // Start polling for completion
      pollJob(res.data.job_id);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Upload failed');
      setLoading(false);
      setFile(null);
    }
  };

  const pollJob = async (id) => {
    try {
      const res = await getJob(id);
      if (res.data.status === 'completed' || res.data.status === 'failed') {
        setProgress(100);
        setTimeout(() => navigate(`/results/${id}`), 800);
      } else {
        setProgress(prev => Math.min(prev + 10, 90));
        setTimeout(() => pollJob(id), 2000);
      }
    } catch (err) {
      console.error('Polling error', err);
      setTimeout(() => pollJob(id), 2000);
    }
  };

  useEffect(() => {
    if (file && !loading) {
      handleUpload();
    }
  }, [file]);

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
          <Link to="/" className="flex items-center">
            <div className="h-12 bg-black/40 border border-white/10 rounded-xl flex items-center justify-center p-1 shadow-lg">
              <img src="/logo.png" alt="Check It Logo" className="h-full object-contain" />
            </div>
          </Link>
          <div className="hidden md:flex gap-8">
            <Link to="/upload" className="font-label-caps text-sm tracking-widest text-secondary-container">Detection</Link>
            <Link to="/dashboard" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">My Reports</Link>
            <Link to="/how-it-works" className="font-label-caps text-sm tracking-widest text-white/70 hover:text-white transition-colors">How It Works</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/dashboard" aria-label="User profile" className="text-white hover:text-secondary-container transition-colors flex items-center bg-white/10 p-2 rounded-full backdrop-blur-md">
            <span className="material-symbols-outlined text-2xl">account_circle</span>
          </Link>
        </div>
      </nav>

      <main className="flex-grow pt-32 pb-16 px-6 md:px-12 flex flex-col items-center relative z-10">
        <motion.div 
          className="w-full max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="inline-block mb-3 px-3 py-1 rounded-full glass-panel-light text-[10px] font-mono-data tracking-widest text-secondary-container border border-secondary-container/30 uppercase">
                Secure Upload Portal
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">Initiate Analysis</h1>
              <p className="font-body-lg text-white/60 max-w-xl">Deepfake and manipulation detection via advanced biometric scan.</p>
            </div>
            
            {/* Status indicator */}
            <div className="glass-panel-light px-4 py-2 rounded-xl flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-risk-low opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-status-risk-low"></span>
              </span>
              <span className="text-xs font-mono-data text-white/80">API Gateway Online</span>
            </div>
          </motion.div>
          
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                exit={{ opacity: 0, height: 0 }}
                className="mb-8"
              >
                <div className="glass-panel bg-status-risk-high/20 border-status-risk-high/40 text-white p-4 rounded-xl flex items-center gap-4">
                  <span className="material-symbols-outlined text-status-risk-high">error</span>
                  <span className="font-body-md">{error}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bento Grid Upload Zone */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[500px]">
            
            {/* Main Dropzone (Span 8) */}
            <motion.div variants={itemVariants} className="lg:col-span-8 h-full">
              <div 
                {...getRootProps()} 
                className={`glass-card rounded-3xl p-8 h-full min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden group transition-all duration-500 ${!loading ? 'cursor-pointer hover:border-secondary-container/50 hover:bg-white/5' : ''} ${isDragActive ? 'border-secondary-container bg-secondary-container/10' : ''}`}
              >
                <input {...getInputProps()} disabled={loading} />
                
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 glass-panel z-20 flex flex-col items-center justify-center p-8 backdrop-blur-xl"
                    >
                      <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full text-secondary-container animate-[spin_4s_linear_infinite]" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="48" strokeDasharray="80 20 40 60"></circle>
                        </svg>
                        <svg className="absolute inset-2 w-44 h-44 text-white/20 animate-[spin_3s_linear_infinite_reverse]" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" opacity="0.5" r="48" strokeDasharray="100 40"></circle>
                        </svg>
                        
                        {/* Dynamic Icon based on file type */}
                        <motion.span 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="material-symbols-outlined text-5xl text-white"
                        >
                          {file?.type.includes('video') ? 'movie' : file?.type.includes('audio') ? 'audio_file' : 'image'}
                        </motion.span>
                      </div>
                      
                      <h3 className="font-headline-md text-2xl text-white mb-2">Analyzing Media</h3>
                      
                      <div className="flex items-center gap-2 text-secondary-container mb-8 glass-panel-light px-5 py-2 rounded-full border border-secondary-container/20">
                        <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                        <span className="font-mono-data text-xs tracking-widest uppercase">Processing on Neural Engine</span>
                      </div>
                      
                      <div className="w-full max-w-md bg-white/10 rounded-full h-1.5 mb-3 overflow-hidden relative">
                        <motion.div 
                          className="bg-gradient-to-r from-secondary-container to-white h-full rounded-full" 
                          initial={{ width: '0%' }}
                          animate={{ width: `${progress}%` }}
                          transition={{ type: "spring", stiffness: 50 }}
                        />
                      </div>
                      
                      <div className="flex justify-between w-full max-w-md font-mono-data text-xs text-white/60">
                        <div className="flex items-center gap-2 truncate max-w-[200px]">
                          <span>{file?.name || 'media_file'}</span>
                        </div>
                        <span className="text-secondary-container font-bold">{progress}%</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center flex flex-col items-center justify-center h-full w-full"
                    >
                      <div className="w-24 h-24 mb-6 rounded-full glass-panel-light flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <span className="material-symbols-outlined text-5xl text-white/70 group-hover:text-white transition-colors">
                          {isDragActive ? 'file_download' : 'cloud_upload'}
                        </span>
                      </div>
                      <h2 className="text-3xl font-headline-md font-semibold text-white mb-4">
                        {isDragActive ? 'Drop file to scan' : 'Drag & drop media here'}
                      </h2>
                      <p className="text-white/50 font-body-md mb-8 max-w-sm">
                        Or click anywhere in this area to open your file browser. Max file size: 100MB.
                      </p>
                      <div className="flex gap-4">
                        <div className="glass-panel-light px-4 py-2 rounded-lg flex gap-2 items-center text-white/60 text-sm">
                          <span className="material-symbols-outlined text-[18px]">video_file</span> MP4, MOV
                        </div>
                        <div className="glass-panel-light px-4 py-2 rounded-lg flex gap-2 items-center text-white/60 text-sm">
                          <span className="material-symbols-outlined text-[18px]">audio_file</span> WAV, MP3
                        </div>
                        <div className="glass-panel-light px-4 py-2 rounded-lg flex gap-2 items-center text-white/60 text-sm">
                          <span className="material-symbols-outlined text-[18px]">image</span> JPG, PNG
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Contextual Sidebar (Span 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Protocol Bento Box */}
              <motion.div variants={itemVariants} className="glass-card rounded-3xl p-6 flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                    <span className="material-symbols-outlined text-white text-lg">shield_locked</span>
                  </div>
                  <h3 className="text-xl font-headline-sm font-semibold text-white">Verification Protocol</h3>
                </div>
                
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/10 ${progress > 10 ? 'bg-secondary-container border-secondary-container' : 'bg-surface-deep'} text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors`}>
                      <span className="material-symbols-outlined text-[16px]">{progress > 10 ? 'check' : '1'}</span>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl glass-panel-light shadow">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className="font-bold text-white text-sm">Metadata Scan</div>
                      </div>
                      <div className="text-white/60 text-xs font-body-sm">Checking file integrity and extraction parameters.</div>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/10 ${progress >= 40 && progress < 100 ? 'bg-white text-surface-deep animate-pulse' : (progress === 100 ? 'bg-secondary-container text-white border-secondary-container' : 'bg-surface-deep text-white/50')} shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors`}>
                      <span className="material-symbols-outlined text-[16px]">{progress === 100 ? 'check' : '2'}</span>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl glass-panel-light shadow">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className="font-bold text-white text-sm">Biometric Engine</div>
                      </div>
                      <div className="text-white/60 text-xs font-body-sm">Deep learning neural networks scan for synthetic noise.</div>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/10 ${progress === 100 ? 'bg-secondary-container text-white border-secondary-container' : 'bg-surface-deep text-white/50'} shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors`}>
                      <span className="material-symbols-outlined text-[16px]">3</span>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl glass-panel-light shadow">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className="font-bold text-white text-sm">Risk Scoring</div>
                      </div>
                      <div className="text-white/60 text-xs font-body-sm">Final probability aggregation.</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Disclaimer Bento Box */}
              <motion.div variants={itemVariants} className="glass-panel rounded-3xl p-6 relative overflow-hidden flex-shrink-0">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <span className="material-symbols-outlined text-[80px]">gavel</span>
                </div>
                <div className="relative z-10">
                  <h4 className="font-label-caps text-xs tracking-wider text-secondary-container mb-2">Legal Disclaimer</h4>
                  <p className="font-body-sm text-sm text-white/60 leading-relaxed">
                    Results are an indicative risk assessment, not legal proof. Combine with expert forensic analysis for proceedings.
                  </p>
                </div>
              </motion.div>

              <AnimatePresence>
                {loading && (
                  <motion.button 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onClick={() => window.location.reload()}
                    className="w-full py-4 px-6 rounded-2xl glass-panel border border-status-risk-high/30 text-white font-label-caps text-sm tracking-wider hover:bg-status-risk-high/20 transition-colors flex items-center justify-center gap-3"
                  >
                    <span className="material-symbols-outlined text-lg">cancel</span>
                    ABORT ANALYSIS
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
