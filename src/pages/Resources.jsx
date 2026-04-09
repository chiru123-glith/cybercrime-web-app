import { useState } from "react";
import { 
  FaDesktop, FaLock, FaSearchPlus, FaCloudDownloadAlt, 
  FaShieldAlt, FaFileAlt, FaTools, FaBalanceScale,
  FaBookReader, FaFirstAid, FaFolderOpen, FaSearch,
  FaArrowUp
} from "react-icons/fa";

const resourcesData = [
  {
    id: 1,
    title: "Digital Resource Centre",
    desc: "Central hub for digital transformation, security frameworks, and IT compliance.",
    icon: <FaDesktop size={28} />,
    tags: ["Interactive Dashboard"],
    verified: true,
    color: "#3a7bd5"
  },
  {
    id: 2,
    title: "Cyber Vault",
    desc: "Secure repository for confidential cyber records, incident reports, and sensitive data.",
    icon: <FaLock size={28} />,
    tags: ["Secure Encrypted Storage", "Incident History"],
    verified: false,
    color: "#6c5ce7"
  },
  {
    id: 3,
    title: "Investigation Toolkit",
    desc: "Professional investigation and forensic analysis tools for cyber experts.",
    icon: <FaSearchPlus size={28} />,
    tags: ["Forensic Tools", "Case Management"],
    verified: false,
    color: "#00b894"
  },
  {
    id: 4,
    title: "Knowledge & Download Hub",
    desc: "Download research papers, e-learning guides, security playbooks, and compliance docs.",
    icon: <FaCloudDownloadAlt size={28} />,
    tags: ["Research Papers", "Security Playbooks"],
    verified: false,
    color: "#e17055"
  },
  {
    id: 5,
    title: "Cyber Security Resources",
    desc: "Comprehensive cyber hygiene practices, technical security documentation, and guidelines.",
    icon: <FaShieldAlt size={28} />,
    tags: ["Guidelines"],
    verified: false,
    color: "#fdcb6e"
  },
  {
    id: 6,
    title: "Documents & Utilities",
    desc: "Important regulatory templates, cybercrime documentation formats, and utility tools.",
    icon: <FaFileAlt size={28} />,
    tags: ["Legal Templates", "Compliance Sheets"],
    verified: false,
    color: "#a29bfe"
  },
  {
    id: 7,
    title: "Tech Tools & Report",
    desc: "Explore analytical reports, security tools, and emerging technology resources.",
    icon: <FaTools size={28} />,
    tags: ["Tech Reports", "DevOps Tools"],
    verified: false,
    color: "#00cec9"
  },
  {
    id: 8,
    title: "Resources & Compliance",
    desc: "Legal, regulatory, and security compliance-related resource hub.",
    icon: <FaBalanceScale size={28} />,
    tags: ["Compliance Guides", "Law Updates"],
    verified: false,
    color: "#636e72"
  },
  {
    id: 9,
    title: "E-Library & Downloads",
    desc: "Digital library for cyber security research, e-learning, and quick downloadables.",
    icon: <FaBookReader size={28} />,
    tags: ["E-books"],
    verified: true,
    color: "#0984e3"
  },
  {
    id: 10,
    title: "Security Docs & Kits",
    desc: "Quick access to security documents, pre-built incident response kits, and SOPs.",
    icon: <FaFolderOpen size={28} />,
    tags: ["Response Kits", "Incident SOPs"],
    verified: false,
    color: "#d63031"
  },
  {
    id: 11,
    title: "Victim Assistance Forms",
    desc: "Official assistance forms and reporting formats for cybercrime victims.",
    icon: <FaFirstAid size={28} />,
    tags: ["Legal Aid Forms", "Complaint Templates"],
    verified: false,
    color: "#e84393"
  },
  {
    id: 12,
    title: "Case Study Library",
    desc: "Real-world case studies on cybercrime incidents, investigation methodologies, and more.",
    icon: <FaFolderOpen size={28} />,
    tags: ["Case Analysis", "Investigation Techniques"],
    verified: false,
    color: "#2d3436"
  }
];

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const filteredResources = resourcesData.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setShowScrollTop(window.scrollY > 300);
    });
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--cyber-bg)', transition: 'background-color 0.3s ease' }}>

      {/* Hero Header */}
      <div className="text-center py-5" style={{ 
        background: 'linear-gradient(135deg, #0a1628 0%, #1a2a4a 50%, #0d1b2a 100%)',
        borderBottom: '2px solid rgba(0, 212, 255, 0.2)'
      }}>
        <h1 className="fw-bold display-5 text-white mb-3" data-aos="fade-down">
          Cyber Resources & Downloads
        </h1>
        <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: '650px' }} data-aos="fade-up">
          Explore a curated collection of cybersecurity resources, toolkits, forms, and compliance documents to support digital security operations.
        </p>

        {/* Search Bar */}
        <div className="d-flex justify-content-center" data-aos="fade-up" data-aos-delay="100">
          <div className="position-relative" style={{ maxWidth: '500px', width: '90%' }}>
            <FaSearch className="position-absolute" style={{ top: '14px', left: '18px', color: '#6c757d' }} />
            <input
              type="text"
              className="form-control form-control-lg rounded-pill ps-5 border-0 shadow-lg"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ backgroundColor: '#fff', color: '#000', fontSize: '1rem' }}
            />
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="container py-5">
        <div className="row g-4">
          {filteredResources.length > 0 ? filteredResources.map((item, index) => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={item.id} data-aos="fade-up" data-aos-delay={index * 40}>
              <div 
                className="card h-100 border-0 rounded-4 position-relative resource-card"
                style={{ 
                  backgroundColor: 'var(--cyber-card-bg)', 
                  border: '1px solid var(--cyber-border)',
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  overflow: 'visible'
                }}
              >
                {/* Verified Badge */}
                {item.verified && (
                  <div className="position-absolute shadow-sm" style={{
                    top: '-10px',
                    left: '16px',
                    backgroundColor: '#0d6efd',
                    color: '#fff',
                    padding: '4px 14px',
                    borderRadius: '20px',
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    zIndex: 3,
                    border: '2px solid rgba(255,255,255,0.2)'
                  }}>
                    <FaShieldAlt size={10} /> Cyber Security Verified
                  </div>
                )}

                <div className="card-body p-4 d-flex flex-column">
                  {/* Icon */}
                  <div 
                    className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                    style={{ 
                      width: '52px', 
                      height: '52px', 
                      color: item.color,
                      backgroundColor: `${item.color}12`,
                      border: `1px solid ${item.color}30`,
                      flexShrink: 0
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h6 className="fw-bold mb-2" style={{ color: 'var(--bs-body-color)', fontSize: '1rem', lineHeight: 1.4 }}>
                    {item.title}
                  </h6>

                  {/* Description */}
                  <p className="small flex-grow-1 mb-3" style={{ color: 'var(--bs-body-color)', opacity: 0.7, lineHeight: 1.6 }}>
                    {item.desc}
                  </p>

                  {/* Tags */}
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    {item.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="badge rounded-pill fw-normal"
                        style={{ 
                          backgroundColor: `${item.color}15`, 
                          color: item.color, 
                          border: `1px solid ${item.color}30`,
                          fontSize: '0.72rem',
                          padding: '5px 12px'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom accent line */}
                <div style={{ 
                  height: '3px', 
                  background: `linear-gradient(90deg, ${item.color}, transparent)`,
                  borderRadius: '0 0 12px 12px',
                  opacity: 0
                }} className="card-accent-line"></div>
              </div>
            </div>
          )) : (
            <div className="col-12 text-center py-5">
              <h4 style={{ color: 'var(--bs-body-color)', opacity: 0.5 }}>No resources found matching "{searchQuery}"</h4>
            </div>
          )}
        </div>
      </div>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn btn-primary rounded-circle shadow-lg position-fixed d-flex align-items-center justify-content-center"
          style={{ bottom: '30px', right: '30px', width: '48px', height: '48px', zIndex: 999, backgroundColor: '#3a7bd5', border: 'none' }}
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default Resources;
