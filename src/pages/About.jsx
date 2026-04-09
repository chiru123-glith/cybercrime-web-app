const About = () => {
  return (
    <section className="about-section py-5">
      <div className="container">

        {/* 🔷 TITLE */}
        <div className="text-center mb-5">
          <h2 className="fw-bold gradient-text">
            Legal Identity & Foundational Recognition ⚖️
          </h2>
          <p className="text-muted">
            CR Cyber Crime Foundation (CRCCF)
          </p>
        </div>

        {/* 🔷 CONTENT */}
        <div className="row g-4">

          {/* LEFT TEXT */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body p-4">

                <p className="card-text">
                  CR Cyber Crime Foundation (CRCCF) is a legally registered
                  Section 8 Company under the Companies Act 2013, Ministry of
                  Corporate Affairs, Government of India.
                </p>

                <p className="card-text">
                  Incorporated on <strong>14 May 2025</strong>, CIN:
                  <strong> U88100D2025NPL049233</strong>, the Foundation operates
                  as a non-profit organisation devoted to justice, education, and empowerment.
                </p>

                <p className="card-text">
                  Our Registered Office—Plot No. 238, Shanti Nagar, Jharapada,
                  Koradakanta, Bhubaneswar—stands as a symbol of public trust and lawful service.
                </p>

              </div>
            </div>
          </div>

          {/* RIGHT TEXT */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body p-4">

                <p className="card-text">
                  Every activity of CRCCF follows <strong>transparency,
                  accountability, and compassion</strong> so that citizens,
                  institutions, and organizations can rely on our authenticity.
                </p>

                <p className="card-text">
                  As a recognized legal entity, CRCCF ensures compliance with all
                  central and state norms, reflecting its dedication to ethical governance.
                </p>

                <p className="card-text">
                  Our vision is to create a <strong>secure digital India</strong>
                  where individuals and organizations can work and grow without fear of cyber threats.
                </p>

                <p className="card-text">
                  Through lawful recognition, CRCCF contributes directly to
                  national security and social welfare.
                </p>

              </div>
            </div>
          </div>

        </div>

        {/* 🔷 IMAGE SECTION */}
        <div className="text-center mt-5">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
            className="img-fluid rounded shadow"
            style={{ maxWidth: "700px" }}
            alt="cyber"
          />
        </div>

      </div>
    </section>
  );
};

export default About;