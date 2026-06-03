import { motion } from 'framer-motion';
import { FaMedal } from 'react-icons/fa';

const achievements = [
  {
    title: "Second Place",
    event: "Freshathon",
    description: "Secured second place in the Freshathon hackathon, designing and deploying an impactful web solution addressing real-world user challenges within the allotted time limit.",
    icon: <FaMedal className="text-slate-300" size={24} />,
    color: "from-slate-400/10 to-zinc-500/10 border-slate-400/20"
  }
];

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Awards & <span className="text-cyan-400">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Timeline grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`grid grid-cols-1 ${
            achievements.length === 1
              ? 'md:grid-cols-1 max-w-md'
              : achievements.length === 2
              ? 'md:grid-cols-2 max-w-4xl'
              : 'md:grid-cols-3 max-w-6xl'
          } gap-8 mx-auto`}
        >
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`glass p-8 rounded-3xl border bg-gradient-to-br ${ach.color} flex flex-col justify-between hover:border-cyan-400/30 hover:scale-[1.02] transition-all duration-300 shadow-lg`}
            >
              <div>
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-950/60 border border-white/5 shadow-md mb-6">
                  {ach.icon}
                </div>

                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase bg-cyan-400/5 px-2.5 py-1 rounded-full border border-cyan-400/10">
                  Hackathon Achievement
                </span>

                <h3 className="text-2xl font-bold text-white font-display mt-4 mb-2">
                  {ach.title}
                </h3>
                <h4 className="text-sm font-semibold text-gray-300 font-display mb-4">
                  {ach.event}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed font-sans">
                  {ach.description}
                </p>
              </div>

              {/* Styled micro decoration */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-gray-500 font-mono">
                <span>Verified</span>
                <span>★ ★ ★</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
