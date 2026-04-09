import { FaHandsHelping, FaUserShield, FaLaptopCode, FaGlobe } from "react-icons/fa";

const Programs = () => {
  const programsList = [
    {
      id: 1,
      title: "Victim Assistance Program",
      description: "Direct technical and legal support for victims of financial cyber fraud, identity theft, and harassment.",
      icon: <FaHandsHelping size={40} className="text-danger mb-3" />,
      tag: "Support"
    },
    {
      id: 2,
      title: "Corporate Cyber Audits",
      description: "Comprehensive security assessments and training for small to medium enterprises to prevent data breaches.",
      icon: <FaGlobe size={40} className="text-primary mb-3" />,
      tag: "Enterprise"
    },
    {
      id: 3,
      title: "Youth Cyber Rangers",
      description: "Educational bootcamps for students to learn ethical hacking, digital footprints, and internet safety.",
      icon: <FaLaptopCode size={40} className="text-warning mb-3" />,
      tag: "Education"
    },
    {
      id: 4,
      title: "Advanced Threat Intelligence",
      description: "Monitoring and analyzing dark web activities to proactively alert organizations and citizens.",
      icon: <FaUserShield size={40} className="text-info mb-3" />,
      tag: "Intelligence"
    }
  ];

  return (
    <div className="container py-5">
      <div className="text-center mb-5" data-aos="fade-up">
        <h1 className="fw-bold display-5 mb-3">Core <span className="gradient-text">Programs</span></h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '700px' }}>
          Discover the initiatives and active programs we run to protect digital assets, train the next generation, and secure justice.
        </p>
      </div>

      <div className="row g-4 mb-5">
        {programsList.map((prog) => (
          <div className="col-lg-6" key={prog.id} data-aos="fade-up" data-aos-delay={prog.id * 100}>
            <div className="card h-100 border-0 shadow-sm hover-card p-4 rounded-4" style={{ backgroundColor: 'var(--cyber-card-bg)', border: '1px solid var(--cyber-border)' }}>
              <div className="card-body d-flex flex-column align-items-start">
                {prog.icon}
                <div className="mb-3">
                  <span className="badge rounded-pill bg-secondary bg-opacity-25 text-secondary">{prog.tag}</span>
                </div>
                <h4 className="card-title fw-bold mb-3">{prog.title}</h4>
                <p className="card-text text-secondary mb-4">{prog.description}</p>
                <div className="mt-auto w-100">
                  <button className="btn btn-outline-primary rounded-pill px-4 cyber-btn">Learn More</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Volunteer Section */}
      <div className="row align-items-center bg-dark rounded-4 overflow-hidden shadow-lg mt-5" data-aos="fade-up">
        <div className="col-lg-6 p-5 text-white position-relative">
          <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(45deg, rgba(0, 212, 255, 0.1), transparent)', zIndex: 0 }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h3 className="fw-bold mb-3">Join a Program</h3>
            <p className="mb-4 lead" style={{ color: '#ccc', fontSize: '1.1rem' }}>
              Want to make a difference? We are always looking for cybersecurity professionals, legal experts, and passionate students to join our active programs.
            </p>
            <button className="btn btn-primary cyber-btn rounded-pill px-4 py-3 fw-bold" style={{ backgroundColor: '#00d2ff', color: '#000', border: 'none' }}>
              Become a Volunteer
            </button>
          </div>
        </div>
        <div className="col-lg-6 p-0 h-100">
          <img 
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
            alt="Collaboration and Teamwork" 
            className="img-fluid h-100 w-100"
            style={{ objectFit: 'cover', minHeight: '350px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Programs;
