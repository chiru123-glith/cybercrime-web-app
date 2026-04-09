import { useNavigate } from "react-router-dom";
import { FaShieldAlt, FaArrowRight, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Hero = () => {
  const nav = useNavigate();
  const [displayText, setDisplayText] = useState("");
  const fullText = "Empowering National Digital Resilience";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50) ;
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="cyber-hero d-flex align-items-center py-5 overflow-hidden position-relative cyber-grid">
      {/* 💠 Animated Background Overlays */}
      <div className="position-absolute w-100 h-100 top-0 start-0" style={{ zIndex: 0, opacity: 0.4 }}>
        <motion.div 
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-100 h-100" 
          style={{ background: 'radial-gradient(circle at 10% 20%, rgba(0, 210, 255, 0.05) 0%, transparent 40%)' }}
        />
      </div>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center">

          {/* 🔷 LEFT TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0"
          >
            {/* 🔷 TYPING SUBTITLE */}
            <div className="mb-3 text-primary fw-bold letter-spacing-2" style={{ letterSpacing: '2px', fontSize: '0.9rem' }}>
              <span className="border-end pe-2 me-2 border-primary border-2">{displayText}</span>
            </div>

            {/* 🔷 TAG */}
            <motion.span 
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.4)" }}
              className="badge rounded-pill text-bg-primary fs-6 px-3 py-2 mb-4 shadow floating" 
              style={{ background: 'linear-gradient(90deg, #00d2ff, #3a7bd5) !important' }}
            >
              <FaShieldAlt className="me-2 text-white" />
              CYBER SECURITY EXPERTS
            </motion.span>

            {/* 🔷 TITLE */}
            <h1 className="fw-bold display-3 lh-tight mb-4 neon-text">
              Protecting India’s <br />
              <span className="gradient-text glitch-text" data-text="Digital Infrastructure">Digital Infrastructure</span>
            </h1>

            {/* 🔷 DESCRIPTION */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ delay: 0.5 }}
              className="lead mb-5" 
              style={{ color: 'var(--bs-body-color)' }}
            >
              CR Cyber Crime Foundation safeguards enterprises and citizens
              through advanced cybersecurity, monitoring, and intelligence-led defense systems.
            </motion.p>

            {/* 🔷 BUTTONS */}
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 210, 255, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary btn-lg px-5 py-3 fw-bold shadow-lg rounded-pill"
                onClick={() => nav("/services")}
                style={{ background: 'linear-gradient(90deg, #00d2ff, #3a7bd5)', border: 'none' }}
              >
                Launch Security Scan <FaArrowRight className="ms-2" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-outline-primary btn-lg px-4 py-3 fw-bold rounded-pill"
                onClick={() => nav("/contact")}
                style={{ backdropFilter: 'blur(10px)', border: '2px solid #3a7bd5' }}
              >
                <FaHeadset className="me-2" /> Global Support
              </motion.button>
            </div>
          </motion.div>

          {/* 🔷 RIGHT IMAGE */}
          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: 20 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="col-lg-6"
          >
            <div className="position-relative p-2 perspective-container">

              <motion.div
                whileHover={{ 
                  rotateX: 10, 
                  rotateY: -15, 
                  scale: 1.02,
                  boxShadow: "0 40px 80px rgba(0, 210, 255, 0.2)"
                }}
                className="card-3d shadow-2xl rounded-5 overflow-hidden"
                style={{ border: '1px solid rgba(0, 212, 255, 0.3)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=1000&q=80"
                  className="img-fluid w-100"
                  alt="Cyber Security 3D Integration"
                  style={{ transition: 'all 0.5s ease', objectFit: 'cover', borderRadius: '30px' }}
                />

                {/* Cyber Overlay Elements */}
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(5, 10, 21, 0.8))' }}></div>

                {/* SUCCESS BADGE */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="success-box floating shadow-lg"
                  style={{ bottom: '30px', left: '30px', background: 'rgba(5, 10, 21, 0.9)', backdropFilter: 'blur(12px)', border: '1px solid #00d2ff', borderRadius: '15px', padding: '12px 20px' }}
                >
                  <span className="fs-3 me-2">🛡️</span>
                  <div>
                    <div className="fw-bold text-primary" style={{ fontSize: '1.2rem' }}>98% SUCCESS</div>
                    <div className="small text-white opacity-75">THREAT MITIGATION RATE</div>
                  </div>
                </motion.div>
                
                {/* Small floating info box */}
                <motion.div 
                  animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="position-absolute top-10 end-10 p-3 bg-dark bg-opacity-75 backdrop-blur-md border border-light border-opacity-10 rounded-3 d-none d-md-block"
                  style={{ top: '10%', right: '10%', backdropFilter: 'blur(10px)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <div className="pulse-dot bg-success" style={{ width: '8px', height: '8px', borderRadius: '50%', boxShadow: '0 0 10px #28a745' }}></div>
                    <span className="small fw-bold">NETWORK STABLE</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative Blur Orbs */}
              <div className="position-absolute top-0 end-0 translate-middle-y bg-primary bg-opacity-20 rounded-circle blur-3xl" style={{ width: '300px', height: '300px', filter: 'blur(120px)', zIndex: -1 }}></div>
              <div className="position-absolute bottom-0 start-0 translate-middle-y bg-info bg-opacity-15 rounded-circle blur-3xl" style={{ width: '250px', height: '250px', filter: 'blur(100px)', zIndex: -1 }}></div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
