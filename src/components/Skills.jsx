import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaJava, FaPython, FaGitAlt, FaGithub, FaServer
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiSpringboot, SiExpress, SiMongodb, SiMysql, SiSqlite, SiPostman, SiVercel, SiRender, SiC, SiCplusplus
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const skillCategories = [
  {
    title: "Frontend",
    icon: <FaReact className="text-cyan-400" size={24} />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, level: 90 },
      { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" />, level: 88 },
      { name: "ReactJS", icon: <FaReact className="text-cyan-400" />, level: 85 },
      { name: "React Native", icon: <FaReact className="text-cyan-500" />, level: 75 },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" />, level: 92 },
    ]
  },
  {
    title: "Backend",
    icon: <FaServer className="text-purple-400" size={24} />,
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" />, level: 78 },
      { name: "Node.js", icon: <FaNodeJs className="text-green-600" />, level: 82 },
      { name: "Express.js", icon: <SiExpress className="text-gray-400" />, level: 80 },
      { name: "REST APIs", icon: <TbApi className="text-amber-400" />, level: 85 },
    ]
  },
  {
    title: "Database",
    icon: <SiMongodb className="text-emerald-400" size={24} />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-emerald-500" />, level: 80 },
      { name: "MySQL", icon: <SiMysql className="text-blue-600" />, level: 82 },
      { name: "SQLite", icon: <SiSqlite className="text-sky-500" />, level: 75 },
    ]
  },
  {
    title: "Languages",
    icon: <FaJsSquare className="text-amber-400" size={24} />,
    skills: [
      { name: "C", icon: <SiC className="text-blue-400" />, level: 85 },
      { name: "C++", icon: <SiCplusplus className="text-blue-500" />, level: 88 },
      { name: "Java", icon: <FaJava className="text-red-500" />, level: 82 },
      { name: "Python", icon: <FaPython className="text-yellow-500" />, level: 75 },
      { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" />, level: 88 },
    ]
  },
  {
    title: "Tools",
    icon: <FaGitAlt className="text-red-400" size={24} />,
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" />, level: 85 },
      { name: "GitHub", icon: <FaGithub className="text-gray-300 light:text-slate-800" />, level: 90 },
      { name: "Postman", icon: <SiPostman className="text-orange-500" />, level: 85 },
      { name: "Vercel", icon: <SiVercel className="text-white light:text-slate-800" />, level: 80 },
      { name: "Render", icon: <SiRender className="text-indigo-400" />, level: 75 },
    ]
  }
];

export default function Skills() {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden px-6 bg-slate-950/20">
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Skill Category Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass p-6 rounded-2xl border border-white/5 bg-slate-900/30 flex flex-col hover:border-cyan-400/20"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-3 border-b border-white/5">
                {category.icon}
                <h3 className="text-xl font-bold text-gray-100 font-display">
                  {category.title}
                </h3>
              </div>

              {/* Skill items */}
              <div className="space-y-5 flex-1">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center space-x-2.5 text-gray-300">
                        <span className="text-base">{skill.icon}</span>
                        <span className="font-sans">{skill.name}</span>
                      </div>
                      <span className="font-mono text-cyan-400 text-xs">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-800/60 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
