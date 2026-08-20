import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listJobs } from '../api';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
    
    // Auto refresh every 5 seconds for pending/processing jobs
    const interval = setInterval(() => {
      fetchJobs();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await listJobs();
      setJobs(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono-data tracking-widest bg-status-risk-low/20 text-status-risk-low border border-status-risk-low/30 uppercase">Completed</span>;
      case 'processing':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono-data tracking-widest bg-white/20 text-white border border-white/30 uppercase animate-pulse">Processing</span>;
      case 'failed':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono-data tracking-widest bg-status-risk-high/20 text-status-risk-high border border-status-risk-high/30 uppercase">Failed</span>;
      default:
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono-data tracking-widest bg-white/10 text-white/70 border border-white/20 uppercase">{status}</span>;
    }
  };

  const getMediaIcon = (type) => {
    if (type === 'image') return 'image';
    if (type === 'audio') return 'audio_file';
    if (type === 'video') return 'movie';
    return 'description';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex h-screen bg-mesh text-on-primary overflow-hidden">
      {/* SideNavBar - Desktop */}
      <aside className="hidden lg:flex flex-col h-screen p-6 w-72 glass-panel border-r border-white/10 z-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/80 to-transparent pointer-events-none rounded-r-3xl"></div>
        {/* Header */}
        <Link to="/" className="flex items-center gap-4 mb-12 px-2 hover:opacity-80 transition-opacity relative z-10">
          <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 drop-shadow-md bg-black/40 border border-white/10 p-1">
            <img src="/logo.png" alt="Check It Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="text-xl font-headline-md font-bold tracking-tight text-white">Check It</h2>
            <p className="text-[10px] font-mono-data tracking-widest text-secondary-container uppercase">Secure Portal</p>
          </div>
        </Link>
        
        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2 relative z-10">
          <Link to="/upload" className="flex items-center gap-4 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-body-md font-medium tracking-wide">New Scan</span>
          </Link>
          <Link to="/dashboard" className="flex items-center gap-4 px-4 py-3 bg-secondary-container/20 border border-secondary-container/30 text-white rounded-xl shadow-lg transition-all duration-200">
            <span className="material-symbols-outlined text-secondary-container">assignment</span>
            <span className="font-body-md font-bold tracking-wide">Incident Logs</span>
          </Link>
          <Link to="/how-it-works" className="flex items-center gap-4 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200">
            <span className="material-symbols-outlined">library_books</span>
            <span className="font-body-md font-medium tracking-wide">How It Works</span>
          </Link>
        </nav>
        
        {/* Footer Area */}
        <div className="mt-auto pt-6 border-t border-white/10 relative z-10">
          <button onClick={() => { localStorage.clear(); navigate('/'); }} className="flex w-full items-center gap-4 px-4 py-3 rounded-xl text-white/50 hover:bg-white/10 hover:text-white transition-colors">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-body-sm font-medium tracking-wide">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 w-full z-50 flex justify-between items-center px-6 h-20 glass-panel shadow-md">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center shadow p-1">
            <img src="/logo.png" alt="Check It Logo" className="h-full object-contain" />
          </div>
        </Link>
        <Link to="/upload" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 text-white">
          <span className="material-symbols-outlined">add</span>
        </Link>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 overflow-y-auto w-full pt-24 lg:pt-0 pb-12 relative z-10">
        <motion.div 
          className="max-w-[1400px] mx-auto p-6 md:p-12"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-2">Incident Logs</h1>
              <p className="font-body-lg text-white/60">Comprehensive history of your biometric and artifact analyses.</p>
            </div>
            <Link to="/upload" className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-white text-surface-deep rounded-full hover:bg-secondary-container transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] font-label-caps tracking-wider text-sm">
              <span className="material-symbols-outlined text-[20px]">add</span>
              NEW SCAN
            </Link>
          </motion.div>
          
          {/* Summary Metrics - Bento Top Row */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-[40px]"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <span className="font-label-caps text-xs text-white/60 uppercase tracking-widest">Total Scans</span>
                <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl text-white flex items-center justify-center">
                  <span className="material-symbols-outlined">radar</span>
                </div>
              </div>
              <div className="relative z-10">
                <span className="text-5xl font-display font-bold text-white">{jobs.length}</span>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-status-risk-low/10 rounded-full blur-[40px]"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <span className="font-label-caps text-xs text-white/60 uppercase tracking-widest">Completed</span>
                <div className="w-10 h-10 bg-status-risk-low/20 border border-status-risk-low/30 rounded-xl text-status-risk-low flex items-center justify-center">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
              </div>
              <div className="relative z-10">
                <span className="text-5xl font-display font-bold text-white">
                  {jobs.filter(j => j.status === 'completed').length}
                </span>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/10 to-transparent pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <span className="font-label-caps text-xs text-white/60 uppercase tracking-widest">System Status</span>
                <div className="flex h-3 w-3 relative mt-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-risk-low opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-status-risk-low"></span>
                </div>
              </div>
              <div className="relative z-10">
                <span className="text-2xl font-headline-md font-semibold text-white">All Systems Nominal</span>
                <p className="font-body-sm text-white/50 mt-2">Auto-refreshing gateway</p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Data List Container - Bento Bottom */}
          <motion.div variants={itemVariants} className="glass-panel rounded-3xl overflow-hidden relative">
            <div className="hidden md:block w-full">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-6 p-6 border-b border-white/10 bg-white/5">
                <span className="font-label-caps text-xs text-white/50 uppercase tracking-widest">Incident Target</span>
                <span className="font-label-caps text-xs text-white/50 uppercase tracking-widest">Date Logged</span>
                <span className="font-label-caps text-xs text-white/50 uppercase tracking-widest">Media Type</span>
                <span className="font-label-caps text-xs text-white/50 uppercase tracking-widest">Analysis Status</span>
                <span className="font-label-caps text-xs text-white/50 uppercase tracking-widest text-right pr-4">Action</span>
              </div>
              
              {loading && jobs.length === 0 ? (
                <div className="p-12 text-center text-white/40 font-body-md flex flex-col items-center justify-center gap-4">
                  <span className="material-symbols-outlined text-4xl animate-spin text-secondary-container">sync</span>
                  Retrieving encrypted logs...
                </div>
              ) : jobs.length === 0 ? (
                <div className="p-16 text-center text-white/40 flex flex-col items-center">
                  <span className="material-symbols-outlined text-6xl mb-4 opacity-50">data_alert</span>
                  <p className="font-body-lg">No scans found.</p>
                  <p className="text-sm mt-2">Upload a file to initiate a new analysis protocol.</p>
                </div>
              ) : (
                <div className="max-h-[600px] overflow-y-auto">
                  {jobs.map(job => (
                    <Link to={`/results/${job.job_id}`} key={job.job_id} className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-6 p-6 items-center border-b border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-4 overflow-hidden">
                        <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl text-white/70 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined">{getMediaIcon(job.media_type)}</span>
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-mono-data text-sm text-white truncate" title={job.filename}>{job.filename?.length > 40 ? job.filename.substring(0, 40) + '...' : (job.filename || 'Unknown Target')}</p>
                          <p className="font-mono-data text-xs text-white/40 truncate mt-1">ID: {job.job_id.substring(0, 8).toUpperCase()}</p>
                        </div>
                      </div>
                      <span className="font-body-sm text-white/80">{new Date(job.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      <span className="font-body-sm text-white/80 flex items-center gap-2 capitalize">
                        {job.media_type}
                      </span>
                      <div>
                        {getStatusBadge(job.status)}
                      </div>
                      <div className="flex justify-end pr-2">
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 group-hover:bg-white group-hover:text-surface-deep group-hover:border-transparent transition-all transform group-hover:scale-110">
                          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            
            {/* Mobile Card View */}
            <div className="md:hidden flex flex-col divide-y divide-white/10">
              {jobs.map(job => (
                <Link to={`/results/${job.job_id}`} key={job.job_id} className="p-6 space-y-4 hover:bg-white/5 transition-colors block group">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-white/70">
                        <span className="material-symbols-outlined text-[20px]">{getMediaIcon(job.media_type)}</span>
                      </div>
                      <p className="font-mono-data text-sm text-white truncate max-w-[180px]">{job.filename || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center gap-4 text-white/50 text-xs">
                      <span>{new Date(job.created_at).toLocaleDateString()}</span>
                      <span className="capitalize border-l border-white/20 pl-4">{job.media_type}</span>
                    </div>
                    {getStatusBadge(job.status)}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
          
        </motion.div>
      </main>
    </div>
  );
}
