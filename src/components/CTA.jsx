import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="cta-section py-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)' }}>
      {/* Animated geometric shapes for background */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: "linear" 
        }}
        className="position-absolute top-0 end-0 translate-middle"
        style={{ width: '400px', height: '400px', background: 'rgba(255,255,255,0.05)', borderRadius: '40%', zIndex: 0 }}
      ></motion.div>
      <motion.div 
        animate={{ 
          rotate: -360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity,
          ease: "linear" 
        }}
        className="position-absolute bottom-0 start-0 translate-middle"
        style={{ width: '300px', height: '300px', background: 'rgba(255,255,255,0.08)', borderRadius: '30%', zIndex: 0 }}
      ></motion.div>

      <div className="container py-5 text-white text-center position-relative" style={{ zIndex: 1 }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="fw-bold display-4 mb-4">Ready to Secure Your Digital <span className="text-dark">Future</span>?</h2>
          <p className="lead mb-5 mx-auto opacity-75" style={{ maxWidth: '700px' }}>
            Empower your organization with state-of-the-art cyber defense strategies. Our experts are ready to guide you.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/contact" 
              className="btn btn-light btn-lg px-5 fw-bold shadow-lg" 
              style={{ padding: '1rem 3rem', borderRadius: '100px', fontSize: '1.2rem', color: '#3a7bd5' }}
            >
              Get Started Now <span className="ms-2">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
