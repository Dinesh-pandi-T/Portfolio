import { motion } from 'framer-motion';
import { FaCertificate, FaMedal } from 'react-icons/fa';

const certifications = [
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy / Technical Academy",
    date: "2024",
    skills: ["C/C++", "Linked Lists", "Trees", "Sorting & Searching", "Recursion"]
  },
  {
    title: "HTML, CSS Course for Beginners",
    issuer: "freeCodeCamp / Interactive Learning",
    date: "2023",
    skills: ["HTML5", "CSS3", "Flexbox & Grid", "Responsive Design"]
  },
  {
    title: "Complete Web Development Course",
    issuer: "Full Stack Academy",
    date: "2024",
    skills: ["ReactJS", "Node.js", "Express.js", "MongoDB", "REST APIs"]
  },
  {
    title: "Problem Solving",
    issuer: "HackerRank Skill Certificate",
    date: "2024",
    skills: ["Algorithms", "Problem Solving", "C++", "Data Structures"]
  },
  {
    title: "SQL Intermediate Certificate",
    issuer: "HackerRank Skill Certificate",
    date: "2024",
    skills: ["SQL", "Subqueries", "Joins", "Aggregations", "DBMS"]
  }
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden px-6 bg-slate-950/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Licences & <span className="text-cyan-400">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass p-6 rounded-2xl border border-white/5 bg-slate-900/30 flex flex-col justify-between hover:border-cyan-400/20 group"
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/5 border border-cyan-400/10 flex items-center justify-center text-cyan-400">
                    <FaCertificate size={18} />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                    Verified Credential
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white font-display leading-snug mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans mb-4">
                  Issued by {cert.issuer} • <span className="font-mono">{cert.date}</span>
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[9px] font-mono font-semibold text-gray-400 bg-slate-950/40 px-2 py-0.5 rounded border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button Mock */}
              <button
                onClick={() => alert(`Opening Certificate detail for: ${cert.title} (Mock Verification)`)}
                className="w-full flex items-center justify-center space-x-2 py-2 rounded-xl border border-white/5 bg-slate-950/40 text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-400/20 group-hover:bg-cyan-400/5 text-xs font-semibold transition-all cursor-pointer"
              >
                <FaMedal size={12} />
                <span>Show Credential</span>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
