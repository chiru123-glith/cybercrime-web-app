import { useState } from "react";
import { FaShieldAlt, FaImages, FaVideo, FaSearch, FaBook, FaUsers, FaGraduationCap, FaNetworkWired } from "react-icons/fa";

const galleryData = [
  {
    id: 1,
    title: "Cyber Awareness Symposium 2023",
    category: "Events",
    date: "5/15/2023",
    desc: "Annual cybersecurity conference with 500+ attendees featuring keynote speakers from top tech firms.",
    itemsCount: "42 Items",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaNetworkWired />,
    verified: true,
  },
  {
    id: 2,
    title: "Digital Forensics Case Study",
    category: "Investigations",
    date: "3/22/2023",
    desc: "Successful resolution of a complex corporate data breach investigation.",
    itemsCount: "18 Items",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaShieldAlt />,
    verified: false,
  },
  {
    id: 3,
    title: "Advanced Threat Detection Workshop",
    category: "Training",
    date: "4/10/2023",
    desc: "Hands-on training session for cybersecurity professionals on emerging threats.",
    itemsCount: "36 Items",
    img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaGraduationCap />,
    verified: false,
  },
  {
    id: 4,
    title: "Rural Cybersecurity Initiative",
    category: "Community",
    date: "2/5/2023",
    desc: "Outreach program educating rural communities about online safety practices.",
    itemsCount: "27 Items",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaUsers />,
    verified: false,
  },
  {
    id: 5,
    title: "Annual Cybersecurity Report 2023",
    category: "Publications",
    date: "1/18/2023",
    desc: "Comprehensive analysis of emerging cyber threats and defense strategies.",
    itemsCount: "1 Item",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaBook />,
    verified: true,
  },
  {
    id: 6,
    title: "CRCCF on National News",
    category: "Media",
    date: "6/30/2023",
    desc: "Feature coverage of our work in combating cybercrime across the region.",
    itemsCount: "8 Items",
    img: "https://images.unsplash.com/photo-1504711434969-e33886168d6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaVideo />,
    verified: false,
  },
  {
    id: 7,
    title: "Cyber Range Training Facility",
    category: "Training",
    date: "3/15/2023",
    desc: "Behind-the-scenes look at our state-of-the-art training center.",
    itemsCount: "24 Items",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaGraduationCap />,
    verified: true,
  },
  {
    id: 8,
    title: "School Cybersecurity Program",
    category: "Community",
    date: "4/22/2023",
    desc: "Teaching digital safety to students in grades 6-12 across the district.",
    itemsCount: "31 Items",
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    icon: <FaUsers />,
    verified: false,
  }
];

const categories = ["All", "Events", "Investigations", "Training", "Community", "Publications", "Media"];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = galleryData.filter(item => {
    const matchesFilter = activeFilter === "All" || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="gallery-page position-relative" style={{ minHeight: '100vh', backgroundColor: 'var(--cyber-bg)', transition: 'background-color 0.3s ease' }}>
      
      {/* Dynamic Background Pattern */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{
        backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
        zIndex: 0
      }}></div>

      {/* HEADER */}
      <div className="container text-center mb-5 position-relative" style={{ zIndex: 2 }}>
        <h1 className="fw-bold display-4 mb-3" style={{ color: 'var(--bs-body-color)' }}>
          Explore Our <span className="gradient-text">Digital Gallery</span>
        </h1>
        <p className="lead mx-auto" style={{ maxWidth: '700px', opacity: 0.8, color: 'var(--bs-body-color)' }}>
          Witness our journey through impactful events, training programs, community initiatives, and groundbreaking research in cybersecurity.
        </p>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="container mb-5 position-relative" style={{ zIndex: 2 }}>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          
          {/* Filters */}
          <div className="d-flex flex-wrap gap-2">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveFilter(cat)}
                className={`btn rounded-pill px-4 ${activeFilter === cat ? 'btn-primary shadow-sm' : 'btn-outline-light'}`}
                style={{ fontWeight: 500, backgroundColor: activeFilter === cat ? '#00d2ff' : 'transparent', color: activeFilter === cat ? '#000' : '#fff' }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="position-relative" style={{ maxWidth: '300px', width: '100%' }}>
            <FaSearch className="position-absolute" style={{ top: '12px', left: '15px', opacity: 0.5, color: 'var(--bs-body-color)' }} />
            <input 
              type="text" 
              className="form-control rounded-pill ps-5 border-0" 
              placeholder="Search gallery..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ backgroundColor: 'var(--cyber-card-bg)', color: 'var(--bs-body-color)', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}
            />
          </div>

        </div>
      </div>

      {/* GALLERY GRID */}
      <div className="container mb-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row g-4">
          {filteredData.length > 0 ? filteredData.map((item, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={item.id} data-aos="fade-up" data-aos-delay={index * 50}>
              <div 
                className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative hover-card"
                style={{ backgroundColor: 'var(--cyber-card-bg)', backdropFilter: 'blur(10px)', border: '1px solid var(--cyber-border)', transition: 'all 0.3s ease' }}
              >
                
                {/* Verified Tag overlay */}
                {item.verified && (
                  <div className="position-absolute top-0 start-0 m-2 badge bg-primary shadow-sm rounded-pill px-3 py-2 z-1 d-flex align-items-center gap-1">
                    <FaShieldAlt /> Verified
                  </div>
                )}
                
                {/* Image Section */}
                <div className="position-relative bg-dark" style={{ height: '180px' }}>
                  <img src={item.img} alt={item.title} className="w-100 h-100 object-fit-cover" style={{ opacity: 0.85 }} />
                  <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient text-white" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.9))' }}>
                    <div className="d-flex align-items-center mb-1">
                      <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-2 shadow-sm" style={{ width: '30px', height: '30px' }}>
                        {item.icon}
                      </div>
                      <span className="small fw-semibold">{item.category} • {item.date}</span>
                    </div>
                    <h6 className="fw-bold mb-0 text-truncate text-white">{item.title}</h6>
                  </div>
                </div>

                {/* Body Content */}
                <div className="card-body d-flex flex-column" style={{ color: 'var(--bs-body-color)' }}>
                  <p className="card-text small mb-4 flex-grow-1" style={{ opacity: 0.8 }}>
                    {item.desc}
                  </p>
                  
                  {/* Footer Tag */}
                  <div className="mt-auto">
                    <span className="badge border px-3 py-2 rounded-pill" style={{ backgroundColor: 'var(--cyber-card-bg)', color: 'var(--bs-body-color)', borderColor: 'var(--cyber-border)' }}>
                      {item.itemsCount}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          )) : (
            <div className="col-12 text-center py-5">
              <h4 style={{ color: 'var(--bs-body-color)', opacity: 0.5 }}>No items found matching your criteria.</h4>
            </div>
          )}
        </div>
      </div>

      {/* IMPACT BANNER */}
      <div className="py-5 position-relative" style={{ backgroundColor: 'rgba(0, 212, 255, 0.05)', borderTop: '1px solid var(--cyber-border)', zIndex: 2 }}>
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col-12">
              <h2 className="fw-bold d-flex justify-content-center align-items-center gap-2" style={{ color: 'var(--bs-body-color)' }}>
                <FaShieldAlt className="fs-4 text-primary" /> Our Impact in Numbers
              </h2>
            </div>
          </div>
          <div className="row text-center g-4">
            <div className="col-md-3">
              <h1 className="fw-bold display-5 mb-1 text-primary">120+</h1>
              <p className="fs-5 mb-0" style={{ color: 'var(--bs-body-color)', opacity: 0.8 }}>Events Hosted</p>
            </div>
            <div className="col-md-3">
              <h1 className="fw-bold display-5 mb-1 text-primary">5,000+</h1>
              <p className="fs-5 mb-0" style={{ color: 'var(--bs-body-color)', opacity: 0.8 }}>People Trained</p>
            </div>
            <div className="col-md-3">
              <h1 className="fw-bold display-5 mb-1 text-primary">350+</h1>
              <p className="fs-5 mb-0" style={{ color: 'var(--bs-body-color)', opacity: 0.8 }}>Cases Investigated</p>
            </div>
            <div className="col-md-3">
              <h1 className="fw-bold display-5 mb-1 text-primary">25+</h1>
              <p className="fs-5 mb-0" style={{ color: 'var(--bs-body-color)', opacity: 0.8 }}>Publications</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Gallery;
