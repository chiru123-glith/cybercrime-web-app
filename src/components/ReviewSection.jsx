import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaQuoteLeft, FaPlus, FaCheckCircle, FaTimes, FaPenAlt } from "react-icons/fa";

const defaultReviews = [
  { name: "Anita Sharma", rating: 5, comment: "CRCCF saved my business from a major ransomware attack! Their team responded in minutes and recovered all data.", role: "CEO, Tech Solutions" },
  { name: "Rahul Deshpande", rating: 5, comment: "I reported a phishing scam that had already taken 50k from my account. CRCCF helped me recover 45k back!", role: "Citizen" },
  { name: "Vikram Singh", rating: 4, comment: "Excellent training on cybersecurity for our legal department. Highly recommend their IT audit services.", role: "Legal Head, Nexus Corp" }
];

const ReviewSection = () => {
  const [reviews, setReviews] = useState(defaultReviews);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "", role: "Verified User" });
  const [submitted, setSubmitted] = useState(false);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setReviews([newReview, ...reviews]);
      setSubmitted(false);
      setIsModalOpen(false);
      setNewReview({ name: "", rating: 5, comment: "", role: "Verified User" });
    }, 1500);
  };

  return (
    <section className="py-5 ReviewSection" style={{ backgroundColor: 'var(--cyber-bg)', position: 'relative' }}>
      <div className="container py-5">
        
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between mb-5 gap-4">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="fw-bold display-5 mb-2">Public <span className="gradient-text">Trust</span> & Feedback</h2>
            <p className="text-secondary mb-0">Join 50,000+ citizens and organizations protected by CRCCF.</p>
          </motion.div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="btn btn-outline-primary d-flex align-items-center gap-2 px-4 py-3 fw-bold rounded-pill"
            style={{ border: '2px solid rgba(0, 212, 255, 0.3)', backdropFilter: 'blur(10px)' }}
          >
            <FaPenAlt /> Write a Review
          </motion.button>
        </div>

        <div className="d-flex flex-column gap-5 position-relative">
          {/* Vertical Timeline Line */}
          <div className="position-absolute h-100" style={{ left: '50%', width: '2px', background: 'rgba(59, 130, 246, 0.2)', transform: 'translateX(-50%)', zIndex: 0 }}></div>

          {reviews.map((rev, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: isLeft ? -100 : 100, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`row position-relative w-100 ${isLeft ? 'justify-content-start' : 'justify-content-end'}`}
                style={{ zIndex: 1 }}
              >
                {/* Visual Node */}
                <div className="position-absolute rounded-circle bg-primary" style={{ width: '16px', height: '16px', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', boxShadow: '0 0 15px #3B82F6', zIndex: 2 }}></div>

                <div className="col-md-5">
                  <motion.div 
                    className="p-3 position-relative"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <div className="d-flex align-items-center mb-3">
                      <FaQuoteLeft className="text-primary opacity-50 me-3" size={30} />
                      <div className="d-flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} color={i < rev.rating ? "#3B82F6" : "rgba(255,255,255,0.1)"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-white-50 mb-4 lh-lg fw-medium">"{rev.comment}"</p>
                    
                    <div className="d-flex align-items-center gap-3 border-top border-secondary pt-3 border-opacity-25">
                      <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold bg-primary" style={{ width: '45px', height: '45px' }}>
                        {rev.name.charAt(0)}
                      </div>
                      <div>
                        <h6 className="mb-0 fw-bold text-white">{rev.name}</h6>
                        <span className="small fw-semibold text-primary">{rev.role.toUpperCase()}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 💠 Review Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center px-3"
              style={{ zIndex: 3000, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)' }}
            >
              <motion.div 
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                className="card border-0 shadow-2xl p-4 p-md-5"
                style={{ maxWidth: '500px', width: '100%', borderRadius: '30px', background: 'var(--cyber-card-bg)', border: '1px solid var(--cyber-border)' }}
              >
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="fw-bold mb-0">Submit Your Experience</h4>
                  <button onClick={() => setIsModalOpen(false)} className="btn btn-link text-secondary p-0"><FaTimes size={24} /></button>
                </div>

                {!submitted ? (
                  <form onSubmit={handleReviewSubmit}>
                    <div className="mb-3">
                      <label className="text-secondary small fw-bold mb-2">FULL NAME</label>
                      <input 
                        type="text" 
                        className="form-control bg-dark border-0 py-3 text-white glow-on-hover" 
                        required 
                        value={newReview.name}
                        onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="text-secondary small fw-bold mb-2">RATING (1-5)</label>
                      <div className="d-flex gap-3 fs-3 text-warning">
                        {[...Array(5)].map((_, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ scale: 1.2 }} 
                            onClick={() => setNewReview({...newReview, rating: i + 1})}
                            style={{ cursor: 'pointer' }}
                          >
                            <FaStar color={(i + 1) <= newReview.rating ? "#3B82F6" : "rgba(255,255,255,0.1)"} />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="text-secondary small fw-bold mb-2">YOUR FEEDBACK</label>
                      <textarea 
                        className="form-control bg-dark border-0 text-white" 
                        rows="4" 
                        required 
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow-lg d-flex align-items-center justify-content-center gap-2" style={{ background: 'linear-gradient(90deg, #00d2ff, #3a7bd5)', border: 'none' }}>
                      <FaPlus /> Post Public Review
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-5">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <FaCheckCircle size={80} className="text-primary mb-4" />
                    </motion.div>
                    <h3 className="fw-bold">THANK YOU!</h3>
                    <p className="text-secondary">Your review has been verified and safely posted to our dashboard.</p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default ReviewSection;
