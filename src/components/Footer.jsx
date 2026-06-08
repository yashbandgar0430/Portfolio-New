import React from 'react';
import { ArrowUp, Code2, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="border-t border-white/5 bg-dark-950/80 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and build info */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-bold text-white tracking-tight">
              Yash Bandgar<span className="text-secondary-400">.</span>
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>

        {/* Quick Links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-400 font-medium">
          <a href="#home" className="hover:text-primary-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-primary-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-primary-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-primary-400 transition-colors">Projects</a>
          <a href="#education" className="hover:text-primary-400 transition-colors">Education</a>
          <a href="#contact" className="hover:text-primary-400 transition-colors">Contact</a>
        </nav>

        {/* Socials & Top Scroll */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
          
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-400 hover:bg-primary-500 hover:text-white transition-all duration-300 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 text-center mt-8 pt-6 border-t border-white/5">
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Yash Bandgar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
