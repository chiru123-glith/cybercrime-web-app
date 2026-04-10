import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot, FaTimes, FaPaperPlane, FaUserShield, FaInfoCircle, FaShieldAlt, FaUserSecret } from "react-icons/fa";
import aiLogo from '../assets/chatbot-robot.png';

const knowledgeBase = [
  { keywords: ["report", "register", "file"], answer: "**[Complaint Registration]**\nTo report a cybercrime:\n1. Visit cybercrime.gov.in\n2. Click on 'Report Other Cybercrime' or 'Report Women/Child Related Crime'\n3. Keep your evidence ready.\nNeed urgent help? Call 1930." },
  { keywords: ["hi", "hello", "hey", "hola"], answer: "Hello! I am your AI Assistant. I can help you with:\n- Fraud & Scams\n- Hacked Accounts\n- OTP/Phishing\n- Complaint Tracking\nHow can I actively assist you today?" }
];

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I'm your AI Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    const userMsg = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      let aiResponse = "";
      
      const input = text.toLowerCase();
      
      // Intent Classification Logic
      const isEmergency = ["money lost", "fraud", "scammed", "money", "stolen", "bank", "urgent"].some(kw => input.includes(kw));
      const isComplaint = ["track", "complaint", "status"].some(kw => input.includes(kw));
      const isHacked = ["hacked", "hack", "access"].some(kw => input.includes(kw));
      const isOTP = ["otp", "pin"].some(kw => input.includes(kw));
      const isPhishing = ["phishing", "link", "sms", "email"].some(kw => input.includes(kw));
      const isSafety = ["safety", "tips", "secure", "protect"].some(kw => input.includes(kw));

      if (isEmergency) {
        aiResponse = "🚨 URGENT ACTION:\n1. Call 1930 immediately\n2. Contact your bank\n3. Report at cybercrime.gov.in";
      } else if (isHacked) {
        aiResponse = "**[Awareness Help]**\nIf your account is hacked:\n1. Reset your passwords immediately.\n2. Enable Two-Factor Authentication (2FA).\n3. Log out from all sessions.";
      } else if (isOTP) {
        aiResponse = "**[Awareness Help]**\nWARNING: Never share your OTP with anyone, not even someone claiming to be from your bank. If you accidentally shared it, call 1930 instantly.";
      } else if (isPhishing) {
        aiResponse = "**[Awareness Help]**\nTo identify fake links:\n- Always check the sender's address\n- Ensure the URL starts with 'https://'\n- Avoid clicking unverified links.";
      } else if (isComplaint) {
        aiResponse = "**[Complaint Support]**\nYou can track your existing complaint by visiting the official portal at cybercrime.gov.in and entering your acknowledgment number.";
      } else if (isSafety) {
        aiResponse = "**[Safety Tips]**\n- Use strong passwords\n- Never share personal details online\n- Enable 2FA on all accounts\n- Verify official URLs before entering data.";
      } else {
        // General Query or Reject
        let bestMatch = null;
        for (const entry of knowledgeBase) {
          if (entry.keywords.some(keyword => input.includes(keyword))) {
            bestMatch = entry.answer;
            break;
          }
        }
        if (bestMatch) {
          aiResponse = bestMatch;
        } else {
          aiResponse = "I'm here to assist only with cybercrime-related issues like fraud, hacking, or reporting complaints. Please ask a relevant question.";
        }
      }

      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1500); // reduced timeout for better UX
  };

  return (
    <>
      {/* 🤖 Floating AI Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="btn btn-primary rounded-circle shadow-lg d-flex align-items-center justify-content-center floating floating-bot-btn"
        style={{ 
          position: 'fixed', 
          bottom: '30px', 
          right: '30px', 
          width: '70px', 
          height: '70px', 
          zIndex: 2000,
          background: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
          border: '3px solid white',
          boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)'
        }}
        title="AI Assistant"
      >
        <img src={aiLogo} alt="AI Assistant Logo" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)' }} />
      </motion.button>

      {/* 🤖 Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="position-fixed chatbot-window"
            style={{ 
              bottom: '110px', 
              right: '30px', 
              width: '400px', 
              maxHeight: '600px', 
              height: '75vh',
              zIndex: 3000,
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              background: 'var(--cyber-card-bg)',
              backdropFilter: 'blur(25px)',
              border: '1px solid var(--cyber-border)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Header */}
            <div className="p-3 d-flex align-items-center justify-content-between text-white" style={{ background: 'linear-gradient(90deg, #2E1F47 0%, #3B82F6 100%)' }}>
              <div className="d-flex align-items-center gap-2">
                <div className="bg-white rounded-circle p-1 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', overflow: 'hidden' }}>
                  <img src={aiLogo} alt="AI Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <h6 className="mb-0 fw-bold d-flex align-items-center gap-2">
                    AI Assistant
                    <span style={{ width: '8px', height: '8px', backgroundColor: '#10B981', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 5px #10B981' }}></span>
                  </h6>
                  <span className="small opacity-75">Online • Support Active</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="btn btn-link text-white p-0"><FaTimes size={20} /></button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow-1 overflow-auto p-4 d-flex flex-column gap-4" style={{ background: 'rgba(0,0,0,0.02)' }}>
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -15 : 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`d-flex gap-2 ${msg.role === 'ai' ? 'justify-content-start align-items-end' : 'justify-content-end align-items-end'}`}
                >
                  {msg.role === 'ai' && (
                    <div className="flex-shrink-0 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', overflow: 'hidden', border: '1px solid rgba(0, 212, 255, 0.3)' }}>
                      <img src={aiLogo} alt="AI" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div 
                    className={`p-3 rounded-4 shadow-sm ${msg.role === 'ai' ? 'bg-dark bg-opacity-75 text-white' : 'bg-primary text-white shadow-lg'}`}
                    style={{ 
                      maxWidth: '85%', 
                      fontSize: '0.95rem',
                      lineHeight: '1.5',
                      border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.15)' : 'none',
                      borderRadius: msg.role === 'ai' ? '24px 24px 24px 8px' : '24px 24px 8px 24px'
                    }}
                  >
                    {/* Render text with line breaks */}
                    {msg.text.split('\n').map((line, k) => (
                      <span key={k}>{line}<br/></span>
                    ))}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="text-primary small ms-3 d-flex align-items-center gap-2">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.4, 1] }} 
                    transition={{ repeat: Infinity, duration: 1 }} 
                    className="spinner-grow spinner-grow-sm" 
                  />
                  AI Assistant is typing...
                </div>
              )}

              {/* Suggestions Grid */}
              {messages.length < 3 && (
                <div className="mt-2">
                  <p className="small text-secondary mb-3 ms-1 fw-bold">QUICK ACTIONS</p>
                  <div className="d-flex flex-wrap gap-2">
                    {[
                      { icon: <FaShieldAlt />, label: "Report Fraud", color: "#FF4D4F", action: "Report Fraud" },
                      { icon: <FaInfoCircle />, label: "Track Complaint", color: "#3B82F6", action: "Track Complaint" },
                      { icon: <FaUserShield />, label: "Emergency Help", color: "#10B981", action: "Emergency Help" },
                      { icon: <FaShieldAlt />, label: "Safety Tips", color: "#9333EA", action: "Safety Tips" }
                    ].map((entry, i) => (
                      <motion.button 
                        key={i} 
                        whileHover={{ scale: 1.05, backgroundColor: entry.color, color: 'white' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSend(entry.action)}
                        className={`btn btn-sm rounded-4 py-2 px-3 text-start d-flex align-items-center gap-2`} 
                        style={{ fontSize: '0.8rem', border: `1px solid ${entry.color}`, color: entry.color, background: 'transparent', transition: 'all 0.2s ease' }}
                      >
                        {entry.icon} {entry.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-dark bg-opacity-25" style={{ borderTop: '1px solid var(--cyber-border)' }}>
              <form onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} className="d-flex gap-3">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="form-control border-0 py-3 px-4 shadow-none rounded-4" 
                  placeholder="Ask about cybercrime..." 
                  style={{ 
                    backgroundColor: 'rgba(255,255,255,0.05)', 
                    color: '#ffffff', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: 'none'
                  }}
                />
                <button type="submit" className="btn btn-primary rounded-4 px-4 d-flex align-items-center justify-content-center shadow-lg">
                  <FaPaperPlane size={18} />
                </button>
              </form>
              <div className="mt-3 text-center d-flex align-items-center justify-content-center gap-2">
                <span className="bg-success rounded-circle" style={{ width: '6px', height: '6px', boxShadow: '0 0 5px #28a745' }}></span>
                <span className="small text-secondary fw-semibold" style={{ fontSize: '0.7rem' }}>
                   SECURE REAL-TIME INTELLIGENCE SESSION
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
