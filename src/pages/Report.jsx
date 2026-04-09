import { motion } from "framer-motion";
import { Shield, AlertTriangle, Send, FileText, Lock, CheckCircle } from "lucide-react";
import { useState } from "react";

const Report = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would normally handle the form submission
  };

  return (
    <div className="container py-5">
      {/* 🚀 Header Section with 3D animation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-5"
      >
        <h1 className="display-4 fw-bold mb-3">
          <span className="gradient-text">Secure Incident Reporting</span>
        </h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
          Your digital safety is our priority. Report cyber threats, scams, and fraudulent activities instantly through our encrypted portal.
        </p>
      </motion.div>

      <div className="row g-5 align-items-start">
        {/* 🔷 LEFT: Reporting Form with 3D Hover effect */}
        <div className="col-lg-7">
          {!submitted ? (
            <motion.div 
              style={{ perspective: 1000 }}
              initial={{ rotateY: -10, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <motion.div 
                whileHover={{ rotateX: 2, rotateY: -2 }}
                className="card border-0 shadow-lg p-4 p-md-5"
                style={{ 
                  background: 'var(--cyber-card-bg)', 
                  backdropFilter: 'blur(15px)',
                  border: '1px solid var(--cyber-border)'
                }}
              >
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Reporter Name</label>
                      <input type="text" className="form-control bg-dark-subtle border-0 py-3" placeholder="Enter Full Name" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email Address (Optional)</label>
                      <input type="email" className="form-control bg-dark-subtle border-0 py-3" placeholder="Enter Email" />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Type of Incident</label>
                      <select className="form-select bg-dark-subtle border-0 py-3" required>
                        <option value="">Select Type</option>
                        <option value="phishing">Phishing Scam</option>
                        <option value="identity">Identity Theft</option>
                        <option value="financial">Financial Fraud</option>
                        <option value="hacking">Hacking Attempt</option>
                        <option value="other">Other Cybercrime</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Incident Details</label>
                      <textarea className="form-control bg-dark-subtle border-0 py-3" rows="5" placeholder="Describe what happened..." required></textarea>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Upload Evidence (Screenshots/Logs)</label>
                      <div className="border-dashed border-2 rounded-3 p-4 text-center" style={{ borderStyle: 'dashed' }}>
                        <FileText className="text-secondary mb-2" size={32} />
                        <p className="mb-0 small text-secondary">Click to upload or drag & drop files here</p>
                        <input type="file" className="visually-hidden" id="reportFile" />
                        <label htmlFor="reportFile" className="btn btn-sm btn-outline-primary mt-2">Browse Files</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check small mb-4">
                        <input className="form-check-input" type="checkbox" id="anonCheck" />
                        <label className="form-check-label text-secondary" htmlFor="anonCheck">
                          Submit this report anonymously. Note: We may not be able to follow up for more details.
                        </label>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn btn-primary w-100 py-3 fw-bold shadow-lg"
                        style={{ background: 'linear-gradient(45deg, #00d2ff, #3a7bd5)', border: 'none' }}
                        type="submit"
                      >
                        <Send className="me-2" size={18} /> Submit Report Securely
                      </motion.button>
                    </div>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="card border-0 shadow-lg p-5 text-center"
              style={{ background: 'var(--cyber-card-bg)', backdropFilter: 'blur(15px)' }}
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, stiffness: 100 }}
              >
                <CheckCircle className="text-success mb-4" size={80} />
              </motion.div>
              <h2 className="fw-bold mb-3">Report Submitted!</h2>
              <p className="text-secondary mb-4">Your report has been encrypted and sent to our team. Thank you for helping us keep the digital world safer.</p>
              <button 
                className="btn btn-outline-primary px-4" 
                onClick={() => setSubmitted(false)}
              >
                Submit another report
              </button>
            </motion.div>
          )}
        </div>

        {/* 🔶 RIGHT: Features & Info */}
        <div className="col-lg-5">
          <div className="ps-lg-4">
            <h3 className="fw-bold mb-4">Why Report to <span className="text-primary">CRCCF</span>?</h3>
            
            <div className="d-flex flex-column gap-4">
              {[
                { 
                  icon: <Shield className="text-primary" />, 
                  title: "Encrypted Portal", 
                  desc: "All submissions are protected by end-to-end encryption to ensure your data stays confidential."
                },
                { 
                  icon: <AlertTriangle className="text-warning" />, 
                  title: "Rapid Response", 
                  desc: "Our cyber intelligence team monitors reports 24/7 for critical threats requiring urgent action."
                },
                { 
                  icon: <Lock className="text-info" />, 
                  title: "Anonymous Option", 
                  desc: "You can choose to report anonymously if you prefer not to share personal information."
                }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="d-flex align-items-start gap-3 p-3 rounded-4"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div className="bg-dark rounded-circle p-3 d-flex align-items-center justify-content-center shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">{feature.title}</h5>
                    <p className="small text-secondary mb-0">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 p-4 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-25">
              <h5 className="fw-bold text-primary mb-2">Need Immediate Help?</h5>
              <p className="small mb-3">If you are currently under a major cyber attack, call our emergency hotline directly.</p>
              <a href="tel:1930" className="btn btn-primary d-inline-flex align-items-center fw-bold px-4">
                Call 1930 (Helpline)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
