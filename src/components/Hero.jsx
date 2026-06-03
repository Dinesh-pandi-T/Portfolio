import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

const words = ["Full Stack Developer", "MERN Stack Developer", "3rd Year CSE Student"];

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        if (currentText === fullWord) {
          setIsDeleting(true);
          setTypingSpeed(1000); // Wait before starting delete
        } else {
          setTypingSpeed(60);
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(300); // Pause before next word
        } else {
          setTypingSpeed(45);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  const handleScroll = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-6"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        {/* Bio Text Column */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.span 
            variants={itemVariants}
            className="text-cyan-400 font-mono tracking-widest text-sm md:text-base font-semibold uppercase mb-3 px-3 py-1 bg-cyan-400/5 rounded-full border border-cyan-400/10"
          >
            Welcome to my portfolio
          </motion.span>
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold font-display leading-[1.1] mb-4 text-white"
          >
            Hi, I'm <span className="gradient-text">Dinesh Pandi T</span>
          </motion.h1>

          <motion.h2 
            variants={itemVariants}
            className="text-xl sm:text-2xl lg:text-3xl font-medium font-display text-gray-300 mb-6 h-10 flex items-center justify-center"
          >
            <span className="text-gray-400 mr-2">I am a</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-bold typing-cursor">
              {currentText}
            </span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-gray-400 max-w-2xl text-base sm:text-lg mb-8 leading-relaxed font-sans"
          >
            Passionate Full Stack Developer focused on building scalable web and mobile applications using React, Spring Boot, Node.js, and modern technologies. I am currently in my 3rd year of Computer Science Engineering.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 mb-8"
          >
            <a 
              href="mailto:avinashdhdh2005@gmail.com" 
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 hover:from-blue-600 hover:via-purple-600 hover:to-cyan-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95"
            >
              Contact Me
            </a>
            <button 
              onClick={() => handleScroll('#projects')}
              className="px-8 py-3.5 rounded-full glass hover:bg-slate-800 text-white font-semibold transition-all hover:border-cyan-400/30 active:scale-95 cursor-pointer"
            >
              View Projects
            </button>
            <a 
              href="/resume_placeholder.pdf" 
              download 
              onClick={(e) => {
                // Prevent crash if PDF doesn't exist, create alert / mock download
                e.preventDefault();
                alert("Downloading Dinesh Pandi T's Resume (Mock File)...");
                const element = document.createElement("a");
                const file = new Blob(["Dinesh Pandi T - Resume Placeholder"], {type: 'text/plain'});
                element.href = URL.createObjectURL(file);
                element.download = "Dinesh_Pandi_T_Resume.pdf";
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              className="px-8 py-3.5 rounded-full border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/5 text-cyan-400 hover:text-cyan-300 font-semibold transition-all duration-300 active:scale-95"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center space-x-4"
          >
            {[
              { icon: <FaLinkedinIn size={18} />, href: "https://www.linkedin.com/in/dineshpandit", label: "LinkedIn" },
              { icon: <FaGithub size={18} />, href: "https://github.com/avinashdhdh2005", label: "GitHub" },
              { icon: <SiLeetcode size={18} />, href: "https://leetcode.com/avinashdhdh2005", label: "LeetCode" },
              { icon: <SiCodechef size={18} />, href: "https://www.codechef.com/users/avinashdhdh2005", label: "CodeChef" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/5 bg-slate-900/40 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
