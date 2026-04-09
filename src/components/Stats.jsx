import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const Counter = ({ value, duration = 2, delay = 0, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        let start = 0;
        const end = parseInt(value);
        if (start === end) return;

        let totalMilisecondsChild = duration * 1000;
        let incrementTime = (totalMilisecondsChild / end);

        let timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start === end) clearInterval(timer);
        }, incrementTime);
      }, delay * 1000);
    }
  }, [isInView, value, duration, delay]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Stats = () => {
  const stats = [
    { label: "Cases Solved", value: "2500", suffix: "+" },
    { label: "Citizens Assisted", value: "50", suffix: "K+" },
    { label: "Threats Blocked", value: "99", suffix: "%" },
    { label: "Expert Agents", value: "120", suffix: "+" },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: 'var(--cyber-bg)', position: 'relative', overflow: 'hidden' }}>
      <div className="section-divider"></div>
      <div className="container py-5">
        <div className="row g-4 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="col-lg-3 col-6"
            >
              <motion.div 
                whileHover={{ y: -15, scale: 1.1, textShadow: "0 0 25px rgba(59, 130, 246, 0.8)" }}
                className="p-4 h-100 d-flex flex-column justify-content-center align-items-center" 
                style={{ cursor: 'pointer' }}
              >
                <h2 className="fw-bold display-4 mb-2" style={{ color: '#00d2ff', filter: 'drop-shadow(0 0 10px rgba(0,210,255,0.4))' }}>
                  <Counter value={stat.value} suffix={stat.suffix} delay={0.2} />
                </h2>
                <div className="text-white opacity-75 fw-semibold small" style={{ letterSpacing: '2px' }}>
                  {stat.label.toUpperCase()}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider"></div>
    </section>
  );
};

export default Stats;
