import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSun, FaMoon, FaSearch, FaRegBell, FaTimes, FaArrowRight, FaQuestionCircle, FaUserPlus } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "../assets/logo.png";

const Navbar = ({ theme, toggleTheme }) => {
  const [time, setTime] = useState(new Date());
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollYProgress, setScrollYProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        setScrollYProgress(scrolled);

        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setShowNavbar(false);
          setMenuOpen(false);
          setIsSearching(false);
        } else {
          setShowNavbar(true);
        }
        setLastScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearching(true);
      }
      if (e.key === 'Escape') {
        setIsSearching(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isSearching && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearching]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}\n\nSearch complete. Redirecting to intelligence portal...`);
      setIsSearching(false);
      setSearchQuery("");
      navigate('/services'); // Example redirect
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Gallery", path: "/gallery" },
    { name: "IT Services", path: "/services" },
    { name: "Resources", path: "/resources" },
    { name: "Recruitment", path: "/recruitment" },
    { name: "Contact", path: "/contact" }
  ];

  const formatTime = (date) => {
    const weekday = date.toLocaleString('en-US', { weekday: 'long' });
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    const timeStr = date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return `${weekday} ${day} ${month} ${year} at ${timeStr} IST`;
  };

  return (
    <header className={`fixed-top w-100 shadow-sm custom-header-transition ${showNavbar ? 'header-visible' : 'header-hidden'}`} style={{ zIndex: 1050 }}>
      {/* 🌐 SYSTEM STATUS BAR (Desktop Only) */}
      <div className="status-bar d-none d-xl-block">
        <div className="container-fluid px-4 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <span className="status-dot"></span>
            <span className="text-uppercase fw-bold">System Status: <span className="text-white">Operational</span></span>
            <span className="mx-3 text-secondary opacity-50">|</span>
            <span className="text-uppercase">Security Level: <span className="text-white">Encrypted</span></span>
          </div>
          <div className="fw-medium text-white opacity-75">
            {formatTime(time)}
          </div>
        </div>
      </div>

      <div className="scroll-progress" style={{ width: `${scrollYProgress}%` }}></div>
      
      <nav className={`navbar navbar-expand-xl glass-nav py-2 ${theme === 'dark' ? 'navbar-dark' : 'navbar-light'} position-relative`}>
        <div className="container-fluid px-2 px-sm-4">
          
          {/* 🏛️ LOGO AREA */}
          <Link className="navbar-brand d-flex align-items-center me-auto me-xl-4" to="/">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              src={logoImg}
              alt="CRCCF Logo"
              className="me-2 h-9 sm:h-10 lg:h-12 w-auto shadow-sm p-1 bg-white rounded-circle"
              style={{ height: '2.4rem', width: 'auto', objectFit: 'contain' }}
            />
            <div className="d-flex flex-column align-items-start lh-1 mt-1 branding-text">
              <span className="fw-bold glitch-text" data-text="CRCCF" style={{ letterSpacing: '0.5px', fontSize: '1.2rem', color: 'inherit', position: 'relative' }}>CRCCF</span>
              <span className="text-secondary fw-semibold mt-1 d-none d-md-block" style={{ fontSize: '0.55rem', letterSpacing: '0.5px' }}>CR CYBER CRIME FOUNDATION</span>
            </div>
          </Link>

          {/* 🔍 FULL SEARCH OVERLAY */}
          <AnimatePresence>
            {isSearching && (
              <motion.div 
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, scaleY: 0 }}
                transition={{ duration: 0.3, ease: "circOut" }}
                className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center px-4"
                style={{ background: 'var(--cyber-navbar)', backdropFilter: 'blur(40px)', zIndex: 1100, transformOrigin: 'top' }}
              >
                <form onSubmit={handleSearchSubmit} className="d-flex align-items-center w-100 bg-dark bg-opacity-25 rounded-pill px-4 border border-primary border-opacity-25 shadow-lg">
                  <FaSearch className="text-primary me-3" size={20} />
                  <input 
                    ref={searchInputRef}
                    type="text" 
                    className="form-control bg-transparent border-0 text-white shadow-none py-3" 
                    placeholder="Search intelligence database..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ fontSize: '1.1rem' }}
                  />
                  <div className="d-flex align-items-center gap-3">
                    <button type="button" onClick={() => setIsSearching(false)} className="btn btn-link text-secondary p-0 ms-2">
                      <FaTimes size={24} />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 📱 MOBILE ACTION GROUP (Visible icons on mobile) */}
          <div className="mobile-action-group d-flex d-xl-none">
            <button onClick={() => setIsSearching(true)} className="btn btn-link p-2 text-secondary" title="Search">
              <FaSearch size={18} />
            </button>
            <button onClick={toggleTheme} className="btn btn-link p-2 text-secondary" title="Toggle Theme">
              {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
          </div>

          {/* 🍔 CUSTOM TOGGLER */}
          <button 
            className={`navbar-toggler border-0 shadow-none p-2 ms-1 ${menuOpen ? 'active' : ''}`} 
            type="button" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <div className="toggler-icon-custom">
               <div className="burger-bars"><span></span><span></span><span></span></div>
            </div>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarContent">
            <ul className="navbar-nav ms-auto mb-2 mb-xl-0">
              {navLinks.map((link, idx) => {
                const isExactActive = link.path === '/' ? location.pathname === '/' : location.pathname.startsWith(link.path);
                return (
                  <motion.li 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="nav-item mx-xl-1" 
                    key={link.name}
                  >
                    <Link 
                      className={`nav-link ${isExactActive ? 'active' : ''}`} 
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      style={{ 
                        fontSize: '0.95rem', 
                        fontWeight: '600',
                        color: isExactActive ? '#00d2ff' : 'inherit',
                      }}
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            {/* 🛠️ DESKTOP ACTION TOOLS */}
            <div className="d-none d-xl-flex align-items-center gap-3 ps-3 border-start border-secondary border-opacity-25 ms-3">
              <motion.button whileHover={{ scale: 1.1, color: '#00d2ff' }} onClick={() => setIsSearching(true)} className="btn btn-link p-0 text-secondary" title="Search">
                <FaSearch size={18} />
              </motion.button>
              
              <motion.button whileHover={{ scale: 1.1 }} className="btn btn-link p-0 text-secondary" title="Notifications">
                <FaRegBell size={20} />
              </motion.button>

              <motion.button whileHover={{ scale: 1.1, rotate: 180 }} onClick={toggleTheme} className="btn btn-link p-0 text-secondary" title="Toggle Theme">
                {theme === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="btn btn-outline-info rounded-pill px-3 py-1 fw-bold shadow-sm d-flex align-items-center gap-2" 
                style={{ fontSize: '0.8rem' }}
              >
                <FaQuestionCircle /> Help
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary rounded-pill px-3 py-1 fw-bold shadow-sm d-flex align-items-center gap-2" 
                style={{ fontSize: '0.8rem', backgroundColor: '#3a7bd5', border: 'none' }}
              >
                <FaUserPlus /> Join Us
              </motion.button>
            </div>

            {/* 🛠️ MOBILE ONLY BUTTONS */}
            <div className="btn-group-mobile d-xl-none">
              <button className="btn btn-outline-info rounded-pill d-flex align-items-center gap-2 py-3">
                <FaQuestionCircle /> Support Center
              </button>
              <button className="btn btn-primary rounded-pill d-flex align-items-center gap-2 py-3" style={{ backgroundColor: '#3a7bd5' }}>
                <FaUserPlus /> Registration Portal
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
