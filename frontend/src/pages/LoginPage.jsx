import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, getMe } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const loginRes = await loginUser({ username: form.email, password: form.password });
      localStorage.setItem('checkit_token', loginRes.data.access_token);
      const me = await getMe();
      localStorage.setItem('checkit_user', JSON.stringify(me.data));
      navigate('/upload');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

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
        </div>
      </nav>
      
      <main className="flex-grow flex items-center justify-center pt-24 pb-16 px-6 relative z-10 w-full">
        <motion.div 
          className="w-full max-w-lg"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="glass-card rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="text-center mb-10 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6 border border-white/20">
                <span className="material-symbols-outlined text-3xl text-white">login</span>
              </div>
              <h1 className="text-3xl font-headline-md font-bold text-white mb-2">Welcome Back</h1>
              <p className="font-body-sm text-white/60">Sign in to your secure investigation portal.</p>
            </div>
            
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }} 
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6"
                >
                  <div className="glass-panel bg-status-risk-high/20 border-status-risk-high/40 text-white p-4 rounded-xl flex items-center gap-3">
                    <span className="material-symbols-outlined text-status-risk-high text-[20px]">error</span>
                    <span className="font-body-sm">{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label-caps text-xs tracking-wider text-white/70 mb-2" htmlFor="email">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-white/50 text-[20px]">mail</span>
                  </div>
                  <input name="email" value={form.email} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-container focus:border-secondary-container font-body-md transition-colors" id="email" placeholder="agent@department.gov" required type="email" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block font-label-caps text-xs tracking-wider text-white/70" htmlFor="password">Password</label>
                  <a className="font-body-sm text-xs text-secondary-container hover:text-white transition-colors" href="#">Recover Access</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-white/50 text-[20px]">lock</span>
                  </div>
                  <input name="password" value={form.password} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-container focus:border-secondary-container font-body-md transition-colors" id="password" placeholder="••••••••" required type="password" />
                </div>
              </div>
              <div className="flex items-center pt-2">
                <input className="h-4 w-4 bg-white/5 border-white/20 rounded focus:ring-secondary-container text-secondary-container" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-3 block font-body-sm text-sm text-white/70" htmlFor="remember-me">Secure Session</label>
              </div>
              <button disabled={loading} className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-lg font-label-caps text-sm tracking-wider font-bold text-surface-deep bg-white hover:bg-secondary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface-deep focus:ring-white transition-all transform hover:scale-[1.02]" type="submit">
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                      AUTHENTICATING...
                    </>
                  ) : 'SIGN IN'}
              </button>
            </form>
            
            <div className="mt-8 pt-8 border-t border-white/10 text-center relative z-10">
              <p className="font-body-sm text-white/50 mb-4">Don't have clearance?</p>
              <Link to="/register" className="w-full inline-flex justify-center py-3 px-4 border border-white/20 rounded-xl bg-white/5 font-label-caps tracking-wider text-sm text-white hover:bg-white/10 transition-colors items-center gap-2">
                REQUEST ACCESS
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
