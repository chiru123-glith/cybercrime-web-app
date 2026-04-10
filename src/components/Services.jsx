import { FaCode, FaCloud, FaShieldAlt, FaChartBar, FaFingerprint, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  { title: "Custom Software Development", desc: "Tailored software solutions built to meet unique business needs.", color: "#3B82F6", icon: <FaCode /> },
  { title: "Cybersecurity & Threat Protection", desc: "Advanced security tools to safeguard your digital assets.", color: "#FF4D4F", icon: <FaShieldAlt /> },
  { title: "Digital Forensic & Evidence Mgmt", desc: "Forensic tools to analyze and manage evidence securely.", color: "#10B981", icon: <FaFingerprint /> },
  { title: "Cloud-Based Software Solutions", desc: "Scalable and secure cloud-native software applications.", color: "#9333EA", icon: <FaCloud /> },
  { title: "AI, Big Data & Analytics", desc: "Unlock insights with advanced AI and analytics solutions.", color: "#3B82F6", icon: <FaChartBar /> },
];

const Services = () => {
  return (
    <section className="services-section py-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #2E1F47 100%)' }}>
      {/* Background Decorative Circles */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0, pointerEvents: 'none' }}>
        <div className="position-absolute" style={{ top: '10%', left: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)', borderRadius: '50%' }}></div>
        <div className="position-absolute" style={{ bottom: '10%', right: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255, 77, 79, 0.1) 0%, transparent 70%)', borderRadius: '50%' }}></div>
      </div>

      <div className="container py-5 position-relative" style={{ zIndex: 1, maxWidth: '900px' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h2 className="fw-bold display-5 mb-3 text-white" style={{ letterSpacing: '-1px' }}>
            Comprehensive <span style={{ color: '#3B82F6' }}>Cyber Solutions</span>
          </h2>
          <p className="text-white-50 mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
            Empowering your digital transformation journey with seamless, intelligent, and highly secure technologies.
          </p>
        </motion.div>

        {/* ZERO-CARD PARAGRAPH FLOW */}
        <div className="d-flex flex-column mt-4">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            >
              <motion.div 
                whileHover={{ 
                  scale: 1.02, 
                  backgroundColor: 'rgba(59, 130, 246, 0.05)',
                  textShadow: '0 0 15px rgba(59, 130, 246, 0.8)'
                }}
                className="py-4 px-3 d-flex align-items-center justify-content-between"
                style={{ 
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <div className="d-flex align-items-start gap-4 service-item-row">
                  <div className="mt-1 glow-icon" style={{ color: '#00d2ff', fontSize: '26px' }}>
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="mb-2 fw-bold text-white">{service.title}</h3>
                    <p className="mb-0 text-white-50" style={{ fontSize: '1.1rem', letterSpacing: '0.5px' }}>{service.desc}</p>
                  </div>
                </div>
                <div className="ms-3 opacity-75" style={{ color: '#00d2ff' }}>
                  <FaChevronRight size={22} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;