import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('sending');
    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-950">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-xs font-semibold text-primary-400 mb-3">
            <Mail className="w-3.5 h-3.5" />
            Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Contact <span className="text-gradient-primary">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left Column: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Let's build something epic!</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Have a project in mind, a job opportunity, or just want to chat about developer projects? Feel free to reach out using the form or direct channels.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email card */}
                <a
                  href="mailto:yash.bandgar@example.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-primary-500/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-550 group-hover:text-white transition-colors duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Email Me</span>
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">yashbandgar5560@gmail.com</span>
                  </div>
                </a>

                {/* Phone card */}
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-secondary-550/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary-500/10 flex items-center justify-center text-secondary-400 group-hover:bg-secondary-650 group-hover:text-white transition-colors duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Call Me</span>
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">+91 8432725050</span>
                  </div>
                </a>

                {/* Location card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-lg bg-emerald-550/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Location</span>
                    <span className="text-sm font-semibold text-slate-300">Hinjawadi, Pune, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Social Channels</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-white/20 text-xs font-semibold text-slate-300 hover:text-white transition-all w-1/2"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-white/20 text-xs font-semibold text-slate-300 hover:text-white transition-all w-1/2"
                  >
                    <Github className="w-4 h-4 text-slate-100" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 shadow-xl relative min-h-[440px]">

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-slate-950/80 backdrop-blur rounded-2xl z-20"
                  >
                    <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-sm text-slate-400 max-w-sm mb-6">
                      Thank you for reaching out, Yash. Your simulated message has been captured. I will get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Name</label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="px-4 py-3 rounded-xl bg-slate-950/70 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder:text-slate-700"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Email</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="johndoe@example.com"
                          required
                          className="px-4 py-3 rounded-xl bg-slate-950/70 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder:text-slate-700"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Subject</label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Inquiry / Job Opportunity"
                        className="px-4 py-3 rounded-xl bg-slate-950/70 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder:text-slate-700"
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Describe your goals or project needs..."
                        required
                        className="px-4 py-3 rounded-xl bg-slate-950/70 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none placeholder:text-slate-700"
                      />
                    </div>

                    {/* Submit State Banner and Button */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex-1 mr-4">
                        {status === 'error' && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-1.5 text-xs text-red-400 font-medium"
                          >
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            Please fill in all required fields.
                          </motion.div>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="px-6 py-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-primary-550 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 transition-colors shadow-lg shadow-primary-500/20 active:scale-95 flex items-center gap-2 self-end disabled:opacity-50"
                      >
                        {status === 'sending' ? (
                          <>
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
