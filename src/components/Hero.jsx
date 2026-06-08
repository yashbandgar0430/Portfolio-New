import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Terminal, Sparkles, Send } from 'lucide-react';
import TechCube from './TechCube';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const techIcons = [
    { name: 'React', color: 'text-cyan-400 bg-cyan-950/40 border-cyan-800/50', delay: 0 },
    { name: 'Node.js', color: 'text-green-400 bg-green-950/40 border-green-800/50', delay: 1.5 },
    { name: 'MongoDB', color: 'text-emerald-500 bg-emerald-950/40 border-emerald-800/50', delay: 0.7 },
    { name: 'Express', color: 'text-slate-200 bg-slate-800/50 border-slate-700/50', delay: 2.2 }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern">
      <div className="bg-grid-glow" />

      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center self-start gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-300 mb-6 backdrop-blur-sm">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Available for new opportunities
          </motion.div>

          {/* Title */}
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-none">
            Hi, I'm <span className="text-gradient-primary">Yash Bandgar</span>
          </motion.h1>

          {/* Subtitle / Role */}
          <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl font-semibold text-slate-200 mb-6 flex items-center gap-2">
            MERN Stack Developer
            <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
          </motion.h2>

          {/* Description */}
          <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
            I craft clean, high-performance, and visually captivating web applications. Specialized in building end-to-end applications using MongoDB, Express.js, React, and Node.js.
          </motion.p>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary-550 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              Get In Touch
              <Send className="w-4 h-4" />
            </a>

            {/* Download Resume Link */}
            <a
              href="/Yash_CV_1.pdf"
              download="Yash_Bandgar_Resume.pdf"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800/80 border border-white/10 hover:border-white/20 active:scale-95 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
            >
              Download Resume
              <Download className="w-4 h-4" />
            </a>

            {/* Social Links */}
            <div className="flex items-center gap-2 ml-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-white/10 hover:border-white/25 hover:text-white transition-colors duration-300 text-slate-400"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-white/10 hover:border-white/25 hover:text-white transition-colors duration-300 text-slate-400"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Graphic Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="lg:col-span-5 relative hidden lg:flex items-center justify-center perspective-[1000px]"
        >
          <TechCube />

          {/* Floating tech elements */}
          {techIcons.map((tech, idx) => {
            const positions = [
              '-top-6 -left-6',
              '-bottom-6 -right-2',
              'top-1/3 -right-12',
              'bottom-1/3 -left-12',
            ];
            return (
              <motion.div
                key={tech.name}
                className={`absolute px-4 py-2 rounded-xl text-xs font-semibold border ${tech.color} shadow-lg shadow-black/30 backdrop-blur-md cursor-default select-none ${positions[idx]}`}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: tech.delay,
                }}
              >
                {tech.name}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
