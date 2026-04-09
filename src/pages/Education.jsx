import { FaShieldAlt, FaUserSecret, FaLock, FaBookOpen } from "react-icons/fa";

const Education = () => {
  const modules = [
    {
      id: 1,
      title: "Phishing Defense Masterclass",
      description: "Learn how to spot and evade advanced social engineering attacks safely.",
      icon: <FaUserSecret size={40} className="text-danger mb-3" />,
      tag: "Beginner"
    },
    {
      id: 2,
      title: "Network Security Fundamentals",
      description: "Understand the basics of firewalls, VPNs, and securing your home and corporate WiFi.",
      icon: <FaShieldAlt size={40} className="text-primary mb-3" />,
      tag: "Intermediate"
    },
    {
      id: 3,
      title: "Data Privacy & Encryption",
      description: "Keep your personal data hidden from malicious actors. Basics of end-to-end encryption.",
      icon: <FaLock size={40} className="text-warning mb-3" />,
      tag: "All Levels"
    }
  ];

  return (
    <div className="container py-5">
      <div className="text-center mb-5" data-aos="fade-up">
        <h1 className="fw-bold display-5 mb-3">Cybercrime <span className="gradient-text">Education</span> Hub</h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
          Arm yourself with knowledge. Our comprehensive curriculum is designed to help you identify threats before they penetrate your defenses.
        </p>
      </div>

      <div className="row g-4 mb-5">
        {modules.map((mod) => (
          <div className="col-lg-4 col-md-6" key={mod.id} data-aos="fade-up" data-aos-delay={mod.id * 100}>
            <div className="card h-100 border-0 shadow-sm hover-card p-4 rounded-4" style={{ backgroundColor: 'var(--cyber-card-bg)', border: '1px solid var(--cyber-border)' }}>
              <div className="card-body d-flex flex-column">
                {mod.icon}
                <div className="mb-3">
                  <span className="badge rounded-pill bg-secondary bg-opacity-25 text-secondary">{mod.tag}</span>
                </div>
                <h4 className="card-title fw-bold mb-3">{mod.title}</h4>
                <p className="card-text text-secondary mb-4">{mod.description}</p>
                <div className="mt-auto">
                  <button className="btn btn-outline-primary rounded-pill px-4 cyber-btn w-100">Start Module</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cyber Resources Section */}
      <div className="row align-items-center bg-dark rounded-4 overflow-hidden shadow-lg mt-5" data-aos="fade-up">
        <div className="col-lg-6 p-0">
          <img 
            src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
            alt="Cyber Code" 
            className="img-fluid h-100 w-100"
            style={{ objectFit: 'cover', minHeight: '350px' }}
          />
        </div>
        <div className="col-lg-6 p-5 text-white position-relative">
          <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(45deg, rgba(0, 212, 255, 0.1), transparent)', zIndex: 0 }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="d-flex align-items-center mb-4">
              <FaBookOpen size={30} className="text-info me-3" />
              <h3 className="fw-bold mb-0">Free Cyber Library</h3>
            </div>
            <p className="mb-4 lead" style={{ color: '#ccc', fontSize: '1.1rem' }}>
              Download our extensive whitepapers, threat intelligence reports, and security checklists completely free. Knowledge belongs to everyone.
            </p>
            <button className="btn btn-primary cyber-btn rounded-pill px-4 py-3 fw-bold mt-2" style={{ backgroundColor: '#00d2ff', color: '#000', border: 'none' }}>
              Browse Digital Library
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
