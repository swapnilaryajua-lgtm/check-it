import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('checkit_token');
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('checkit_user')); } catch { return null; }
  })();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const logout = () => {
    localStorage.removeItem('checkit_token');
    localStorage.removeItem('checkit_user');
    navigate('/login');
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/upload', label: 'Upload' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/how-it-works', label: 'How It Works' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            {/* Shield Icon */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="transition-transform duration-300 group-hover:scale-110">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#00D9FF" />
                </linearGradient>
              </defs>
              <path d="M16 2L4 8v8c0 7.73 5.12 14.96 12 16.8C22.88 30.96 28 23.73 28 16V8L16 2z" fill="url(#logoGrad)" opacity="0.9"/>
              <path d="M13 16l2.5 2.5L20 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <span
              className="text-xl font-extrabold tracking-wider"
              style={{
                background: 'linear-gradient(135deg, #2563EB, #00D9FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 8px rgba(0,217,255,0.3))',
              }}
            >
              CHECK IT
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(l.to)
                    ? 'text-[#00D9FF] bg-[#00D9FF]/10'
                    : 'text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-3">
            {token && user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #00D9FF)' }}>
                    {(user.full_name || user.email || 'U')[0].toUpperCase()}
                  </div>
                  <span className="text-sm text-[#9CA3AF] max-w-[120px] truncate">
                    {user.full_name || user.email}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-[#9CA3AF] hover:text-[#FF4444] transition-colors px-3 py-1.5 rounded-lg hover:bg-[#FF4444]/10"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm !py-2 !px-5">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm !py-2 !px-5">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F9FAFB" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass border-t border-white/5 px-4 py-3 space-y-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                isActive(l.to)
                  ? 'text-[#00D9FF] bg-[#00D9FF]/10'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="border-t border-white/5 pt-3 mt-2">
            {token ? (
              <button onClick={logout} className="w-full text-left px-4 py-3 text-sm text-[#FF4444] hover:bg-[#FF4444]/10 rounded-lg transition-colors">
                Logout
              </button>
            ) : (
              <div className="flex gap-2 px-2">
                <Link to="/login" className="btn-secondary text-sm !py-2 flex-1 text-center">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm !py-2 flex-1 text-center">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
