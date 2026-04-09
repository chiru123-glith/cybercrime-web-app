import { Link } from "react-router-dom";
import { FaBriefcase, FaShieldAlt, FaFlag, FaInfoCircle, FaCalendarAlt, FaMicrophone, FaSearch, FaEdit } from "react-icons/fa";

const recruitmentSections = [
  { id: 1, title: "Job Vacancy", desc: "Explore current job openings at CRCCF.", icon: <FaBriefcase size={28} />, color: "#00d2ff", verified: false },
  { id: 2, title: "Recruitment Rules/Policies", desc: "Understand the recruitment policies of CRCCF.", icon: <FaShieldAlt size={28} />, color: "#2de898", verified: false },
  { id: 3, title: "Post Vacancy - Members Only", desc: "Know the steps for successful recruitment.", icon: <FaFlag size={28} />, color: "#b671fe", verified: false },
  { id: 4, title: "Online Application Portal", desc: "Apply for jobs through our online system.", icon: <FaInfoCircle size={28} />, color: "#ff5e91", verified: false },
  
  { id: 5, title: "Recruitment Advertisements", desc: "Schedule of all recruitment drives.", icon: <FaCalendarAlt size={28} />, color: "#ffc107", verified: true },
  { id: 6, title: "Press Release and Notices", desc: "Official announcements from CRCCF.", icon: <FaMicrophone size={28} />, color: "#ff6b6b", verified: false },
  { id: 7, title: "Application Status", desc: "Track your recruitment status easily.", icon: <FaSearch size={28} />, color: "#20c997", verified: false },
  { id: 8, title: "Submit Resume", desc: "Submit your resume for future opportunities.", icon: <FaEdit size={28} />, color: "#6610f2", verified: false }
];

const Recruitment = () => {
  return (
    <section className="position-relative py-5" style={{ minHeight: '100vh', backgroundColor: 'var(--cyber-bg)', overflow: 'hidden', transition: 'background-color 0.3s ease' }}>
      
      {/* Dynamic Background Pattern */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{
        backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        zIndex: 0
      }}></div>

      <div className="container position-relative z-index-1 mt-5" style={{ zIndex: 2 }}>
        
        {/* HEADER TEXT */}
        <div className="text-center mb-5">
          <h1 className="fw-bold display-4 mb-3" style={{ color: 'var(--bs-body-color)' }}>
            Recruitment Portal — <span className="gradient-text">CRCCF</span>
          </h1>
          <p className="lead mx-auto" style={{ maxWidth: '800px', opacity: 0.8, color: 'var(--bs-body-color)' }}>
            Access and explore recruitment rules, career opportunities, official notices, selection process and track your application status — all in one place.
          </p>
        </div>

        <div className="text-center mb-4">
          <span className="text-uppercase fw-bold" style={{ color: '#00d2ff', letterSpacing: '2px', fontSize: '0.85rem' }}>
            Explore Recruitment Sections
          </span>
        </div>

        {/* CARDS GRID */}
        <div className="row g-4">
          {recruitmentSections.map((section, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={section.id} data-aos="fade-up" data-aos-delay={index * 50}>
              <div 
                className="card h-100 position-relative hover-card" 
                style={{ 
                  backgroundColor: 'var(--cyber-card-bg)', 
                  border: `1px solid var(--cyber-border)`, 
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  borderRadius: '12px'
                }}
              >
                <div className="card-body p-4 d-flex flex-column text-start">
                  
                  {/* Icon Box */}
                  <div 
                    className="icon-box d-flex align-items-center justify-content-center mb-4 rounded-3"
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      backgroundColor: `${section.color}15`, 
                      color: section.color,
                      border: `1px solid ${section.color}40`,
                      boxShadow: `0 0 15px ${section.color}20`
                    }}
                  >
                    {section.icon}
                  </div>

                  {/* Title & Desc */}
                  <h5 className="card-title fw-bold mb-3" style={{ color: 'var(--bs-body-color)' }}>{section.title}</h5>
                  <p className="card-text small flex-grow-1" style={{ opacity: 0.8, color: 'var(--bs-body-color)' }}>
                    {section.desc}
                  </p>

                  {/* Discover Link */}
                  <div className="mt-4">
                    <Link to="#" className="text-decoration-none fw-semibold d-flex align-items-center gap-1" style={{ color: section.color }}>
                      Learn more <span>→</span>
                    </Link>
                  </div>

                </div>

                {/* Verified Badge */}
                {section.verified && (
                  <div className="position-absolute shadow-lg" style={{ 
                    top: '-10px', 
                    left: '15px', 
                    backgroundColor: '#0d6efd', 
                    color: '#fff', 
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    zIndex: 2,
                    border: '1px solid #70b0ff'
                  }}>
                    <FaShieldAlt size={10} /> Cyber Security Verified
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Recruitment;
