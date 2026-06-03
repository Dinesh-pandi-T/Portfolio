import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1500; // 1.5s total loading time
    const intervalTime = 15;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(() => {
              onComplete();
            }, 600); // Allow fadeout animation to complete
          }, 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#030712] font-display"
        >
          <div className="relative flex flex-col items-center max-w-xs w-full px-6">
            {/* Spinning/floating glowing circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute w-24 h-24 rounded-full border-t-2 border-r-2 border-cyan-400 opacity-20 filter blur-sm"
            />
            
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 flex items-center mb-6"
            >
              <span className="text-blue-400 font-mono">&lt;</span>
              <span>DPT</span>
              <span className="text-cyan-400 font-mono">/&gt;</span>
            </motion.div>

            {/* Percentage Text */}
            <div className="text-sm tracking-[0.2em] uppercase font-mono text-cyan-400 mb-2">
              Initializing...
            </div>
            <motion.div 
              className="text-3xl font-bold font-mono text-gray-100 mb-4"
              key={Math.round(progress)}
              initial={{ opacity: 0.7, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.05 }}
            >
              {Math.round(progress)}%
            </motion.div>

            {/* Progress Bar Track */}
            <div className="w-full h-[3px] bg-slate-800 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>
            
            <div className="text-[10px] text-gray-500 uppercase mt-4 tracking-widest text-center">
              Dinesh Pandi T • 3rd Year CSE Student & Full Stack Dev
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
