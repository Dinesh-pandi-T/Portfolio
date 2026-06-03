import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto clear success banner
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-6">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mb-4">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Contact Information & SVG Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-display">
                Let's discuss something great!
              </h3>
              <p className="text-gray-400 leading-relaxed font-sans">
                I am open to internships, freelance projects, and full-time software engineering roles. If you have an idea, feel free to drop a message!
              </p>

              {/* Direct Info list */}
              <div className="space-y-4 pt-4">
                <a 
                  href="tel:9080417299" 
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-slate-900/30 hover:border-cyan-400/20 hover:bg-cyan-400/5 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaPhoneAlt size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-500 font-mono uppercase">Call Me</h4>
                    <span className="text-sm font-semibold text-gray-200">+91 90804 17299</span>
                  </div>
                </a>

                <a 
                  href="mailto:avinashdhdh2005@gmail.com" 
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-slate-900/30 hover:border-cyan-400/20 hover:bg-cyan-400/5 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-500 font-mono uppercase">Email Me</h4>
                    <span className="text-sm font-semibold text-gray-200">avinashdhdh2005@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 rounded-2xl border border-white/5 bg-slate-900/30 group">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-500 font-mono uppercase">Location</h4>
                    <span className="text-sm font-semibold text-gray-200">Coimbatore, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium SVG Map Placeholder */}
            <div className="glass p-4 rounded-3xl border border-white/5 bg-slate-900/30 overflow-hidden relative h-52">
              <svg className="w-full h-full opacity-60" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Grid Gridlines */}
                <path d="M 0,20 L 400,20 M 0,60 L 400,60 M 0,100 L 400,100 M 0,140 L 400,140 M 0,180 L 400,180" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <path d="M 40,0 L 40,200 M 100,0 L 100,200 M 160,0 L 160,200 M 220,0 L 220,200 M 280,0 L 280,200 M 340,0 L 340,200" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                
                {/* Topographic organic curves */}
                <path d="M -50,150 Q 80,80 150,120 T 300,60 T 450,130" stroke="rgba(34, 211, 238, 0.08)" strokeWidth="2" fill="none" />
                <path d="M -20,170 Q 100,120 180,160 T 350,100 T 480,160" stroke="rgba(168, 85, 247, 0.08)" strokeWidth="1.5" fill="none" />
                
                {/* Secondary routes */}
                <path d="M 200,0 L 180,60 L 220,110 L 210,200" stroke="rgba(255,255,255,0.05)" strokeWidth="3" fill="none" />
                <path d="M 0,120 H 400" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none" />

                {/* Glow Pin Radar Ring */}
                <circle cx="220" cy="110" r="16" fill="rgba(34, 211, 238, 0.1)">
                  <animate attributeName="r" values="8;24;8" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="220" cy="110" r="4" fill="#22d3ee" />
              </svg>
              <div className="absolute bottom-4 left-4 bg-slate-950/80 border border-white/10 px-3 py-1 rounded-lg text-[10px] font-mono text-cyan-400">
                Sri Eshwar College Area • Coimbatore
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass p-8 md:p-10 rounded-3xl border border-white/5 bg-slate-900/30 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 rounded-xl border border-white/5 bg-slate-950/40 text-white placeholder-gray-600 focus:border-cyan-400/50 focus:bg-slate-950/80 outline-none transition-all font-sans text-sm"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                    Your Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-5 py-3.5 rounded-xl border border-white/5 bg-slate-950/40 text-white placeholder-gray-600 focus:border-cyan-400/50 focus:bg-slate-950/80 outline-none transition-all font-sans text-sm"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Collaboration Opportunities"
                  className="w-full px-5 py-3.5 rounded-xl border border-white/5 bg-slate-950/40 text-white placeholder-gray-600 focus:border-cyan-400/50 focus:bg-slate-950/80 outline-none transition-all font-sans text-sm"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project or role..."
                  className="w-full px-5 py-3.5 rounded-xl border border-white/5 bg-slate-950/40 text-white placeholder-gray-600 focus:border-cyan-400/50 focus:bg-slate-950/80 outline-none transition-all font-sans text-sm resize-none"
                />
              </div>

              {/* Success Notification */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center space-x-3 text-sm font-sans"
                  >
                    <FaCheckCircle size={18} />
                    <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 hover:from-blue-600 hover:via-purple-600 hover:to-cyan-600 text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-cyan-500/25 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
