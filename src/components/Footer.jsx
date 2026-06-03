import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaAngleUp } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950/40 relative px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Copy info */}
        <div className="text-sm text-gray-500 font-sans text-center md:text-left">
          <p>© {new Date().getFullYear()} Dinesh Pandi T. All rights reserved.</p>
          <p className="text-xs text-gray-600 mt-1 font-mono">Designed & Developed by Dinesh Pandi T</p>
        </div>

        {/* Social connections */}
        <div className="flex items-center space-x-4">
          {[
            { icon: <FaLinkedinIn size={15} />, href: "https://www.linkedin.com/in/dineshpandit", label: "LinkedIn" },
            { icon: <FaGithub size={15} />, href: "https://github.com/avinashdhdh2005", label: "GitHub" },
            { icon: <SiLeetcode size={15} />, href: "https://leetcode.com/avinashdhdh2005", label: "LeetCode" },
            { icon: <SiCodechef size={15} />, href: "https://www.codechef.com/users/avinashdhdh2005", label: "CodeChef" }
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center border border-white/5 bg-slate-900/40 text-gray-500 hover:text-cyan-400 hover:border-cyan-400 hover:bg-cyan-400/5 transition-all duration-300"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 active:scale-90 transition-all border border-cyan-400/20 cursor-pointer"
            aria-label="Scroll to top"
          >
            <FaAngleUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
