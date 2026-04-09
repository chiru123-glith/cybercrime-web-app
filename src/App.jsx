import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import Services from "./components/Services";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Recruitment from "./pages/Recruitment";
import Programs from "./pages/Programs";
import Resources from "./pages/Resources";
import Report from "./pages/Report";

function App() {
  const [theme, setTheme] = useState("dark"); // Default dark mode

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const location = useLocation();

  // Handle navigation updates
  useEffect(() => {
    window.scrollTo(0, 0); // Always start at the top
    AOS.refresh();         // Re-trigger animations
  }, [location.pathname]);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main style={{ paddingTop: '110px', flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </main>

      <Footer />
      <AIChatbot />
    </>
  );
}

export default App;
