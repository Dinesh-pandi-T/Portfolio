import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCodeBranch, FaLightbulb, FaDatabase } from 'react-icons/fa';

// Reusable Counter component that starts counting when it scrolls into view
function Counter({ end, duration = 1500, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp = null;
    const endVal = parseInt(end, 10);
    if (isNaN(endVal)) {
      setCount(end); // Fallback for strings
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      setCount(Math.floor(easedProgress * endVal));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const stats = [
    { label: "LeetCode Solved", end: "140", suffix: "+", color: "from-amber-400 to-orange-500" },
    { label: "CodeChef Solved", end: "250", suffix: "+", color: "from-amber-600 to-red-600" },
    { label: "SkillRack Solved", end: "1200", suffix: "+", color: "from-blue-500 to-indigo-600" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Narrative Bio */}
          <motion.div 
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-100 font-display">
              3rd Year Computer Science Engineering student at Sri Eshwar College of Engineering
            </h3>
            
            <p className="text-gray-400 leading-relaxed font-sans text-lg">
              I am highly passionate about full stack web development, mobile applications, APIs, and algorithmic problem solving. My journey in tech involves turning complex user problems into simple, beautiful, and highly scalable digital products.
            </p>
            
            <p className="text-gray-400 leading-relaxed font-sans text-lg">
              With a strong foundation in Data Structures and Algorithms (DSA), Database Management Systems (DBMS), and modern software development pipelines, I enjoy building modular APIs and intuitive frontends.
            </p>

            {/* Interest Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <FaGraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">CSE Major</h4>
                  <p className="text-xs text-gray-500">Sri Eshwar College</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <FaCodeBranch size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Full Stack Development</h4>
                  <p className="text-xs text-gray-500">MERN & Spring Boot</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <FaLightbulb size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Problem Solving</h4>
                  <p className="text-xs text-gray-500">DSA & Competitions</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-gray-300">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <FaDatabase size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Databases & APIs</h4>
                  <p className="text-xs text-gray-500">MongoDB, MySQL & REST</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards Column */}
          <motion.div 
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`glass glass-hover p-6 rounded-2xl flex flex-col justify-between h-40 border border-white/5 bg-slate-900/30 ${
                  stats.length === 3 && i === 2 ? 'col-span-2' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${stat.color} opacity-40 blur-md mb-2`} />
                <div className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white mb-2">
                  <Counter end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-gray-400 font-display">
                  {stat.labelText || stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
