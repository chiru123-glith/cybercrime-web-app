import Hero from "../components/Hero";
import Services from "../components/Services";
import Features from "../components/Features";
import Stats from "../components/Stats";
import ReviewSection from "../components/ReviewSection";
import CTA from "../components/CTA";
import { motion } from "framer-motion";
import { FaShieldAlt, FaKey, FaUserSecret } from "react-icons/fa";

const Home = () => {
  return (
    <div style={{ backgroundColor: '#2E1F47', overflowX: 'hidden', minHeight: '100vh', color: '#FFFFFF' }}>
      <Hero />
      <Services />
      <Stats />
      <ReviewSection />
      <Features />
      <CTA />
    </div>
  );
};

export default Home;