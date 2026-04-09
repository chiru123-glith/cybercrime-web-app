import { FaShieldAlt, FaUserTie, FaHeadset } from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  { title: "Trusted Organization", desc: "Recognized as a leading authority in cybersecurity.", icon: <FaShieldAlt size={40} className="text-primary mb-3" /> },
  { title: "Expert Team", desc: "Our professionals have decades of combined experience.", icon: <FaUserTie size={40} className="text-primary mb-3" /> },
  { title: "24/7 Support", desc: "We are available around the clock to assist you.", icon: <FaHeadset size={40} className="text-primary mb-3" /> },
];

const Features = () => {
  return (
    <section className="py-5" style={{ backgroundColor: 'var(--cyber-bg)' }}>
      <div className="container py-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h2 className="fw-bold display-5 mb-3">Why Choose <span className="gradient-text">CRCCF</span>?</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>Our mission is to build a secure digital world through expertise and dedicated support.</p>
        </motion.div>
        
        <div className="d-flex flex-column gap-5 mx-auto mt-5" style={{ maxWidth: '800px' }}>
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="d-flex align-items-start gap-4 pb-4"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="mt-1" style={{ color: '#00d2ff', fontSize: '32px' }}>
                {feature.icon}
              </div>
              <div>
                <h3 className="fw-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-white-50 mb-0 lh-lg" style={{ fontSize: '1.1rem' }}>{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;