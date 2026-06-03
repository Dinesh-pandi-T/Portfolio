import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';

export default function Experience() {
  const experiences = [
    {
      role: "Winter Intern – MERN Stack",
      company: "CodeHubNexus",
      duration: "2025 (16 Days)",
      description: "Completed a intensive hands-on internship focused on building full-stack web applications using MongoDB, Express.js, React, and Node.js. Developed modular backend codebases, created secure REST APIs, and integrated dynamic React frontends.",
      bullets: [
        "Architected modular and scalable backend structures utilizing Express Routers and middleware.",
        "Designed and implemented RESTful API endpoints for user authentication, CRUD operations, and resource queries.",
        "Integrated MongoDB with Mongoose for efficient schema modeling and query handling.",
        "Worked on frontend integration, resolving state management issues and connecting components with axios."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Work <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-slate-800 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Timeline Icon */}
                <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-400/25">
                  <FaBriefcase size={14} className="md:size-4" />
                </div>

                {/* Job Card */}
                <div className="glass p-6 md:p-8 rounded-2xl border border-white/5 bg-slate-900/30 hover:border-cyan-400/20 shadow-xl">
                  {/* Header info */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white font-display">
                        {exp.role}
                      </h3>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-semibold text-lg font-display">
                        {exp.company}
                      </span>
                    </div>

                    <div className="flex items-center text-gray-500 text-sm font-medium gap-1.5 font-mono">
                      <FaCalendarAlt />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed text-sm md:text-base font-sans">
                    {exp.description}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest font-mono mb-2">Key Contributions & Learnings</h4>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-sm text-gray-400">
                          <FaCheckCircle className="text-cyan-400 mt-1 mr-2.5 flex-shrink-0" size={14} />
                          <span className="font-sans leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
