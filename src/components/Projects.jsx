import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import civicImg from '../assets/civic.png';
import votingImg from '../assets/voting.png';
import learningImg from '../assets/learning.png';

const projects = [
  {
    title: "Smart Civic System",
    image: civicImg,
    description: "A civic issue reporting platform where citizens upload real-time images and GPS locations for complaint registration. Administrators manage regions, assign field workers, and track issue resolution with live updates and proof verification.",
    tags: ["ReactJS", "React Native", "Spring Boot", "Firebase Auth", "RealtimeDB"],
    github: "https://github.com/avinashdhdh2005/smart-civic-system",
    demo: "#"
  },
  {
    title: "Smart Voting System",
    image: votingImg,
    description: "A secure offline voting system using QR codes and biometric fingerprint authentication on a POS-style device for tamper-proof voting using an MFS100 Biometric Sensor.",
    tags: ["ReactJS", "Django", "SQLite3", "MFS100 Sensor", "QR Codes"],
    github: "https://github.com/avinashdhdh2005/smart-voting-system",
    demo: "#"
  },
  {
    title: "Smart Student-Teacher Learning Platform",
    image: learningImg,
    description: "An offline-first learning system where students access lessons without internet, while teachers assign and sync progress via Wi-Fi or USB to a central dashboard.",
    tags: ["React Native", "ReactJS", "Django", "MongoDB", "Offline Sync"],
    github: "https://github.com/avinashdhdh2005/smart-learning-platform",
    demo: "#"
  }
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass rounded-3xl overflow-hidden border border-white/5 bg-slate-900/30 flex flex-col hover:border-cyan-400/20 group shadow-xl"
            >
              {/* Image Section */}
              <div className="relative h-56 overflow-hidden bg-slate-950 flex items-center justify-center border-b border-white/5">
                <img 
                  src={proj.image} 
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] sm:text-[11px] font-mono tracking-wider font-semibold text-cyan-400 px-2.5 py-1 bg-cyan-400/5 rounded-full border border-cyan-400/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white font-display mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {proj.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl border border-white/10 hover:border-cyan-400 hover:bg-cyan-400/5 text-gray-300 hover:text-cyan-300 font-semibold text-sm transition-all"
                  >
                    <FaGithub size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={proj.demo}
                    onClick={(e) => {
                      if (proj.demo === '#') {
                        e.preventDefault();
                        alert(`Opening Live Demo for ${proj.title} (Mock Simulation)...`);
                      }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold text-sm transition-all shadow-md shadow-blue-500/10 hover:shadow-cyan-500/20 active:scale-95"
                  >
                    <FaExternalLinkAlt size={13} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
