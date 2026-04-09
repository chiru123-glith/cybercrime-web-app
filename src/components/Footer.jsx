import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import logoImg from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer pt-5 pb-3 bg-dark text-white">

      <div className="container">
        <div className="row g-4">

          {/* 🔷 LEFT ABOUT */}
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-3">
              <img
                src="https://res.cloudinary.com/dstfxfxje/image/upload/v1766490115/office_logo-Photoroom_tzjoei.png"
                className="me-3 h-9 sm:h-10 lg:h-12 w-auto bg-white rounded-circle shadow p-1"
                alt="CRCCF Logo"
                style={{ height: '3rem', width: 'auto', objectFit: 'contain' }}
              />
              <h5 className="fw-bold mb-0">CRCCF</h5>
            </div>
            <p className="small text-light" style={{ opacity: 0.8 }}>
              CR Cyber Crime Foundation is highly professional and efficient in their work.
              We provide cybersecurity awareness and IT services like MERN stack,
              Python, SEO, and digital marketing.
            </p>
            <div className="d-flex gap-3 mt-3">
               <a href="#" className="text-white fs-5"><FaFacebook /></a>
               <a href="#" className="text-white fs-5"><FaTwitter /></a>
               <a href="#" className="text-white fs-5"><FaLinkedin /></a>
               <a href="#" className="text-white fs-5"><FaInstagram /></a>
            </div>
          </div>

          {/* 🔷 LINKS */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3 border-bottom pb-2 d-inline-block border-secondary">Useful Links</h5>
            <ul className="list-unstyled footer-links lh-lg mt-2">
              <li><Link to="/" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Home</Link></li>
              <li><Link to="/about" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>About Us</Link></li>
              <li><Link to="/services" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Services</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Contact Us</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none" style={{ opacity: 0.8 }}>Report a Cyber Crime</Link></li>
            </ul>
          </div>

          {/* 🔷 CONTACT */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3 border-bottom pb-2 d-inline-block border-secondary">Office Address</h5>
            
            <ul className="list-unstyled mt-2 lh-lg" style={{ opacity: 0.8 }}>
               <li><FaMapMarkerAlt className="me-2 text-primary" /> Bhubaneswar, Odisha, India</li>
               <li><FaPhone className="me-2 text-primary" /> +91 9777999529</li>
               <li><FaEnvelope className="me-2 text-primary" /> hr@crcybercrime.org</li>
            </ul>

            {/* 🔥 BUTTONS */}
            <div className="mt-4">
              <Link to="/contact" className="btn btn-primary w-100 mb-2 shadow-sm fw-bold">
                ⚠ Emergency Report
              </Link>
              <button className="btn btn-outline-light w-100 shadow-sm">
                Add Your Review
              </button>
            </div>
          </div>

        </div>

        <hr className="border-secondary mt-5" />

        {/* 🔷 BOTTOM */}
        <div className="text-center small text-light mt-3" style={{ opacity: 0.7 }}>
          © {new Date().getFullYear()} CR Cyber Crime Foundation. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;