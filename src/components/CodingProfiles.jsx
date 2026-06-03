import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import { FaLaptopCode } from 'react-icons/fa';

function AnimatedCounter({ end, duration = 1500, prefix = "" }) {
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
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp = null;
    const endVal = parseInt(end, 10);
    if (isNaN(endVal)) {
      setCount(end);
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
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
      {prefix}{count}
    </span>
  );
}

export default function CodingProfiles() {
  const profiles = [
    {
      platform: "LeetCode",
      icon: <SiLeetcode className="text-amber-500" size={36} />,
      solved: "140",
      rating: "1423",
      ratingLabel: "Contest Rating",
      url: "https://leetcode.com/avinashdhdh2005",
      color: "border-amber-500/20 hover:border-amber-500/40 bg-amber-500/5",
      textColor: "text-amber-400",
      accentGlow: "rgba(245, 158, 11, 0.15)",
      badge: "Pupil Equivalent",
      percentile: "Top 35%"
    },
    {
      platform: "CodeChef",
      icon: <SiCodechef className="text-amber-700" size={36} />,
      solved: "250",
      rating: "1380", // Mock or estimated
      ratingLabel: "Problems Solved",
      url: "https://www.codechef.com/users/avinashdhdh2005",
      color: "border-amber-700/20 hover:border-amber-700/40 bg-amber-700/5",
      textColor: "text-amber-600",
      accentGlow: "rgba(180, 83, 9, 0.15)",
      badge: "2-Star Coder",
      percentile: "Competitive"
    },
    {
      platform: "SkillRack",
      icon: <FaLaptopCode className="text-blue-500" size={36} />,
      solved: "1200",
      rating: "Daily Track",
      ratingLabel: "Consistency",
      url: "https://www.skillrack.com",
      color: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      textColor: "text-blue-400",
      accentGlow: "rgba(59, 130, 246, 0.15)",
      badge: "Gold Badge Solver",
      percentile: "Consistent"
    }
  ];

  return (
    <section id="coding-profiles" className="py-24 relative overflow-hidden px-6 bg-slate-950/20">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Coding <span className="text-cyan-400">Profiles</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {profiles.map((prof, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`glass p-8 rounded-3xl border flex flex-col justify-between transition-all ${prof.color}`}
              style={{
                boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.05), 0 0 15px ${prof.accentGlow}`
              }}
            >
              <div>
                {/* Platform Header */}
                <div className="flex items-center justify-between mb-8">
                  {prof.icon}
                  <span className={`text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/5 bg-slate-900/60 ${prof.textColor}`}>
                    {prof.percentile}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white font-display mb-1">
                  {prof.platform}
                </h3>
                <p className="text-xs text-gray-500 mb-6 font-mono">{prof.badge}</p>

                {/* Rating & Solved Counts */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                    <span className="text-sm text-gray-400 font-sans">Problems Solved</span>
                    <span className="text-xl font-bold font-mono text-white">
                      <AnimatedCounter end={prof.solved} />+
                    </span>
                  </div>

                  {prof.platform === "LeetCode" ? (
                    <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                      <span className="text-sm text-gray-400 font-sans">{prof.ratingLabel}</span>
                      <span className="text-xl font-bold font-mono text-cyan-400">
                        <AnimatedCounter end={prof.rating} />
                      </span>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                      <span className="text-sm text-gray-400 font-sans">{prof.ratingLabel}</span>
                      <span className="text-xl font-bold font-mono text-gray-300">
                        {prof.rating}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <a
                  href={prof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3 rounded-xl border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/5 text-gray-300 hover:text-cyan-300 text-sm font-semibold transition-all`}
                >
                  View Profile
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
