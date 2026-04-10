import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [formState, setFormState] = useState("idle"); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => setFormState("success"), 1500);
  };

  const contactInfos = [
    { 
      icon: <FaMapMarkerAlt size={28} />, 
      title: "Global Headquarters", 
      content: "Bhubaneswar, Odisha, India", 
      color: "#00d2ff" 
    },
    { 
      icon: <FaPhone size={28} />, 
      title: "24/7 Security Hotline", 
      content: "+91 9777999529", 
      color: "#3a7bd5" 
    },
    { 
      icon: <FaEnvelope size={28} />, 
      title: "Official Correspondence", 
      content: "hr@crcybercrime.org", 
      color: "#00d2ff" 
    }
  ];

  return (
    <section className="contact-section py-5 cyber-grid overflow-hidden" style={{ minHeight: '100vh', backgroundColor: 'var(--cyber-bg)' }}>
      <div className="container py-5">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <span className="badge rounded-pill px-3 py-2 text-bg-primary bg-opacity-25 text-primary mb-3 shadow-lg neon-text">Get in Touch</span>
          <h1 className="display-4 fw-bold mb-3 neon-text">Connect with our <span className="gradient-text">Experts</span></h1>
          <p className="lead text-secondary mx-auto" style={{ maxWidth: '750px' }}>
            Whether you're seeking digital protection, legal consultation, or corporate security audits, 
            our specialized teams are ready to assist you worldwide.
          </p>
        </motion.div>
        
        <div className="row g-5 align-items-stretch">
          
          {/* 🔷 LEFT: Contact Cards & Socials */}
          <div className="col-lg-5">
            <div className="d-flex flex-column h-100 gap-4">
              {contactInfos.map((info, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="card-3d p-4 rounded-4 shadow-lg"
                  style={{ 
                    background: 'var(--cyber-card-bg)', 
                    border: '1px solid var(--cyber-border)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div className="d-flex align-items-center gap-4">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center floating" 
                      style={{ 
                        width: '65px', 
                        height: '65px', 
                        background: `rgba(${info.color === '#00d2ff' ? '0, 210, 255' : '58, 123, 213'}, 0.1)`,
                        color: info.color,
                        boxShadow: `0 0 20px rgba(${info.color === '#00d2ff' ? '0, 210, 255' : '58, 123, 213'}, 0.2)`
                      }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1 letter-spacing-1">{info.title}</h5>
                      <p className="mb-0 text-secondary">{info.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Outreach */}
              <div className="mt-auto p-4 rounded-4 text-center text-lg-start" style={{ background: 'rgba(255,255,255,0.03)', border: '1px dashed var(--cyber-border)' }}>
                <h6 className="fw-bold mb-3">Join our Security Community</h6>
                <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                  {[FaLinkedin, FaTwitter, FaFacebook].map((Social, i) => (
                    <motion.a 
                      key={i} 
                      href="#" 
                      whileHover={{ scale: 1.2, color: '#00d2ff' }}
                      className="text-secondary fs-4"
                    >
                      <Social />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 🔷 RIGHT: Professional Form */}
          <div className="col-lg-7">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="card border-0 h-100 shadow-2xl overflow-hidden perspective-container"
              style={{ borderRadius: '24px' }}
            >
              <div className="card-3d h-100" style={{ 
                background: 'var(--cyber-card-bg)', 
                border: '1px solid var(--cyber-border)',
                backdropFilter: 'blur(20px)',
                padding: '3rem'
              }}>
                {formState !== "success" ? (
                  <>
                    <h3 className="fw-bold mb-4">Send a Secure <span className="text-primary">Inquiry</span></h3>
                    <form onSubmit={handleSubmit}>
                      <div className="row g-4 mb-4">
                        <div className="col-md-6">
                          <label className="form-label small fw-bold text-secondary uppercase">Full Name</label>
                          <input type="text" className="form-control form-control-lg bg-dark bg-opacity-25 border-0 text-white rounded-3 shadow-none glow-on-hover" placeholder="Enter Full Name" required style={{ border: '1px solid rgba(255,255,255,0.1)' }} />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small fw-bold text-secondary uppercase">Email Address</label>
                          <input type="email" className="form-control form-control-lg bg-dark bg-opacity-25 border-0 text-white rounded-3 shadow-none glow-on-hover" placeholder="john@defense.com" required style={{ border: '1px solid rgba(255,255,255,0.1)' }} />
                        </div>
                      </div>
                      <div className="mb-4">
                        <label className="form-label small fw-bold text-secondary uppercase">Department Inquiry</label>
                        <select className="form-select form-select-lg bg-dark bg-opacity-25 border-0 text-white rounded-3 shadow-none glow-on-hover" required style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                          <option value="" className="text-dark">Select Department</option>
                          <option value="hr" className="text-dark">Human Resources / Careers</option>
                          <option value="support" className="text-dark">Security Support Services</option>
                          <option value="legal" className="text-dark">Legal & Compliance</option>
                          <option value="media" className="text-dark">Media & Communications</option>
                        </select>
                      </div>
                      <div className="mb-4">
                        <label className="form-label small fw-bold text-secondary uppercase">Your Message</label>
                        <textarea className="form-control bg-dark bg-opacity-25 border-0 text-white rounded-3 shadow-none glow-on-hover" rows="5" placeholder="Detail your requirements here..." required style={{ border: '1px solid rgba(255,255,255,0.1)' }}></textarea>
                      </div>
                      
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={formState === "sending"}
                        type="submit" 
                        className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-2"
                        style={{ background: 'linear-gradient(90deg, #00d2ff, #3a7bd5)', border: 'none' }}
                      >
                        {formState === "sending" ? (
                          <div className="spinner-border spinner-border-sm" role="status"></div>
                        ) : (
                          <>
                            <FaPaperPlane /> <span>Send Secure Message</span>
                          </>
                        )}
                      </motion.button>
                    </form>
                  </>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-5"
                  >
                    <div className="display-1 text-success mb-4 scale-up-center">✓</div>
                    <h2 className="fw-bold mb-3">Professional Connection established</h2>
                    <p className="text-secondary mb-5">Your encrypted message has been routed to the relevant department. Expect a formal response within 24 business hours.</p>
                    <button className="btn btn-outline-primary" onClick={() => setFormState("idle")}>
                      Send another message
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Map Placeholder */}
        <div className="mt-5 rounded-5 overflow-hidden shadow-lg border border-opacity-10 border-light" style={{ height: '350px' }}>
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight="0" 
            marginWidth="0" 
            title="CRCCF Headquarters"
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Bhubaneswar,India&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            style={{ filter: 'grayscale(1) invert(0.9) contrast(1.2) opacity(0.8)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default Contact;
