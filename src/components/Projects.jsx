import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Github, ExternalLink, Dumbbell, MessageSquare, Pizza } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Gym Management System',
    description: 'A complete MERN stack solution for gym owners and members. Track workouts, manage subscriptions, schedule trainers, and process payments.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    icon: Dumbbell,
    color: 'from-blue-600/20 to-cyan-600/20 border-blue-500/25',
    accentColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    // Custom inline preview mockup representation
    preview: (
      <div className="w-full h-full bg-slate-950/80 p-4 font-sans flex flex-col gap-2 select-none">
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <span className="text-[10px] font-bold text-white flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            FitPulse Dashboard
          </span>
          <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">Active</span>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div className="p-2 rounded bg-slate-900 border border-white/5 flex flex-col">
            <span className="text-[8px] text-slate-500">Monthly Visitors</span>
            <span className="text-xs font-bold text-white">+1,248</span>
            <span className="text-[7px] text-emerald-400 font-mono mt-0.5">+12.4%</span>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-white/5 flex flex-col">
            <span className="text-[8px] text-slate-500">Revenue Stream</span>
            <span className="text-xs font-bold text-white">4,850</span>
            <span className="text-[7px] text-emerald-400 font-mono mt-0.5">+8.2%</span>
          </div>
        </div>
        <div className="mt-1 p-2 rounded bg-slate-900/60 border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-[7px] text-white">JD</div>
            <div className="flex flex-col">
              <span className="text-[8px] font-semibold text-white">John Doe</span>
              <span className="text-[6px] text-slate-500">Premium Member</span>
            </div>
          </div>
          <span className="text-[7px] text-slate-400 font-mono">Checked in 10m ago</span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: 'AI Chatbot',
    description: 'Intelligent conversational assistant powered by OpenAI APIs. Features streaming responses, chat history persistent storage, and voice commands.',
    tags: ['React.js', 'Node.js', 'Express.js', 'OpenAI API', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    icon: MessageSquare,
    color: 'from-purple-600/20 to-pink-600/20 border-purple-500/25',
    accentColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    // Custom inline preview mockup representation
    preview: (
      <div className="w-full h-full bg-slate-950/80 p-4 font-sans flex flex-col gap-2 select-none justify-between">
        <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
          <span className="text-[10px] font-bold text-white">MindBot AI</span>
        </div>
        <div className="flex flex-col gap-2 mt-1 flex-1 overflow-hidden">
          <div className="self-end max-w-[80%] bg-purple-600/20 border border-purple-500/20 p-2 rounded-lg text-[8px] text-slate-200">
            Write a quick Node.js script.
          </div>
          <div className="self-start max-w-[85%] bg-slate-900 border border-white/5 p-2 rounded-lg text-[8px] text-slate-300">
            <div className="flex items-center gap-1 text-[7px] text-purple-400 font-mono mb-1">
              <span>● MindBot</span>
            </div>
            Here is your script: <code className="text-yellow-200">const express = ...</code>
          </div>
        </div>
        <div className="mt-2 p-1.5 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between">
          <span className="text-[8px] text-slate-500">Ask MindBot anything...</span>
          <span className="text-[9px] bg-purple-600 text-white px-2 py-0.5 rounded">Send</span>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: 'Pizza Store App',
    description: 'An interactive full-stack e-commerce app with pizza customization builders, animated shopping cart summaries, and Stripe checkout verification.',
    tags: ['React.js', 'Node.js', 'Express.js', 'Stripe API', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    icon: Pizza,
    color: 'from-orange-600/20 to-red-600/20 border-orange-500/25',
    accentColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    // Custom inline preview mockup representation
    preview: (
      <div className="w-full h-full bg-slate-950/80 p-4 font-sans flex flex-col justify-between select-none">
        <div className="flex justify-between items-center border-b border-white/5 pb-2">
          <span className="text-[10px] font-bold text-white flex items-center gap-1">
            🍕 SliceSlice
          </span>
          <span className="text-[8px] text-orange-400 font-bold">Cart: (2)</span>
        </div>
        <div className="flex gap-3 items-center py-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center relative shadow-lg shadow-orange-500/25">
            <span className="text-2xl">🍕</span>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[8px] font-bold text-white flex items-center justify-center rounded-full">L</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-bold text-white">Supreme Cheese Blast</span>
            <span className="text-[7px] text-slate-400">Extra Jalapenos, Mushrooms</span>
            <span className="text-[8px] font-bold text-orange-400">$18.99</span>
          </div>
        </div>
        <div className="p-2 rounded bg-orange-600 hover:bg-orange-700 text-white font-bold text-[9px] text-center transition-colors">
          Checkout with Stripe ($18.99)
        </div>
      </div>
    )
  }
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-xs font-semibold text-primary-400 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Featured <span className="text-gradient-primary">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 shadow-xl flex flex-col group h-full"
              >
                {/* Visual Preview Header (Device simulation mockup) */}
                <div className="h-44 w-full bg-slate-900 border-b border-white/5 overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-500">
                  {/* Subtle hover gradient screen overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-40 transition-opacity duration-300 z-10 pointer-events-none`} />
                  {project.preview}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-xl border ${project.accentColor}`}>
                          <ProjectIcon className="w-4 h-4" />
                        </div>
                        <h3 className="font-bold text-white text-lg group-hover:text-primary-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-slate-900 border border-white/5 text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded-xl text-xs font-semibold bg-primary-500 hover:bg-primary-600 text-white flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
