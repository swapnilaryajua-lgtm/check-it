import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await registerUser({
        username: form.username,
        email: form.email,
        password: form.password
      });
      // Automatically redirect to login on success
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const pw = form.password;
    if (!pw) return 0;
    let strength = 0;
    if (pw.length > 5) strength += 25;
    if (pw.length > 7) strength += 25;
    if (/[A-Z]/.test(pw)) strength += 25;
    if (/[0-9]/.test(pw)) strength += 25;
    return strength;
  };

  const strength = getPasswordStrength();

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
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-secondary-container/10 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="text-center mb-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6 border border-white/20">
                <span className="material-symbols-outlined text-3xl text-white">how_to_reg</span>
              </div>
              <h1 className="text-3xl font-headline-md font-bold text-white mb-2">Request Clearance</h1>
              <p className="font-body-sm text-white/60">Create an account to access the neural engine.</p>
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
            
            <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
              <div>
                <label className="block font-label-caps text-xs tracking-wider text-white/70 mb-2" htmlFor="username">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-white/50 text-[20px]">person</span>
                  </div>
                  <input name="username" value={form.username} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-container focus:border-secondary-container font-body-md transition-colors" id="username" placeholder="Agent Name" required type="text" />
                </div>
              </div>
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
                <label className="block font-label-caps text-xs tracking-wider text-white/70 mb-2" htmlFor="password">Security Key (Password)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-white/50 text-[20px]">lock</span>
                  </div>
                  <input name="password" value={form.password} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-container focus:border-secondary-container font-body-md transition-colors" id="password" placeholder="••••••••" required type="password" />
                </div>
                {form.password && (
                  <div className="mt-3">
                    <div className="flex justify-between mb-1">
                      <span className="font-label-caps text-[10px] tracking-wider text-white/50 uppercase">Encryption Strength</span>
                      <span className="font-label-caps text-[10px] tracking-wider text-white/50">{strength}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1 overflow-hidden">
                      <motion.div 
                        className={`h-full rounded-full ${strength < 50 ? 'bg-status-risk-high' : strength < 100 ? 'bg-tertiary' : 'bg-status-risk-low'}`} 
                        initial={{ width: 0 }}
                        animate={{ width: `${strength}%` }}
                        transition={{ type: 'spring', stiffness: 50 }}
                      ></motion.div>
                    </div>
                  </div>
                )}
              </div>
              <div>
                <label className="block font-label-caps text-xs tracking-wider text-white/70 mb-2" htmlFor="confirmPassword">Verify Security Key</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-white/50 text-[20px]">verified</span>
                  </div>
                  <input name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-container focus:border-secondary-container font-body-md transition-colors" id="confirmPassword" placeholder="••••••••" required type="password" />
                </div>
              </div>
              
              <button disabled={loading} className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-lg font-label-caps text-sm tracking-wider font-bold text-surface-deep bg-white hover:bg-secondary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface-deep focus:ring-white transition-all transform hover:scale-[1.02] mt-4" type="submit">
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                      PROVISIONING...
                    </>
                  ) : 'ESTABLISH CLEARANCE'}
              </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-white/10 text-center relative z-10">
              <p className="font-body-sm text-white/50 mb-4">Already have credentials?</p>
              <Link to="/login" className="w-full inline-flex justify-center py-3 px-4 border border-white/20 rounded-xl bg-white/5 font-label-caps tracking-wider text-sm text-white hover:bg-white/10 transition-colors items-center gap-2">
                SIGN IN
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
