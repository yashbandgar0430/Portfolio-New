import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Database, Sparkles, Briefcase, Award } from 'lucide-react';

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const stats = [
    { label: 'Completed Projects', value: '15+', icon: Briefcase, color: 'text-cyan-400 bg-cyan-500/10' },
    { label: 'Tech Stack Focus', value: 'MERN', icon: Code, color: 'text-purple-400 bg-purple-500/10' },
    { label: 'Database Exp', value: 'MongoDB/Firebase', icon: Database, color: 'text-emerald-400 bg-emerald-500/10' }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-xs font-semibold text-primary-400 mb-3">
            <User className="w-3.5 h-3.5" />
            Discover
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            About <span className="text-gradient-primary">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Stats Dashboard Graphic */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={cardVariants}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Main Stats Card */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 shadow-xl relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-500/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-secondary-500/10 rounded-full blur-2xl" />

              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Key Highlights</h3>
                  <p className="text-xs text-slate-400">Overview of my focus</p>
                </div>
              </div>

              {/* Grid of stats */}
              <div className="grid grid-cols-1 gap-4 relative z-10">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-lg ${stat.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm text-slate-300 font-medium">{stat.label}</span>
                      </div>
                      <span className="text-lg font-bold text-white">{stat.value}</span>
                    </div>
                  );
                })}
              </div>

              {/* Simulation Github Commits Graph */}
              <div className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-white/5 relative z-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono text-slate-400">weekly_commits.json</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="flex justify-between items-end h-16 pt-2">
                  {[40, 65, 30, 85, 45, 95, 60, 80, 50, 75, 90, 100].map((val, idx) => (
                    <div key={idx} className="w-[6%] bg-gradient-to-t from-primary-600 to-secondary-500 rounded-t-sm transition-all duration-500 hover:opacity-80 group relative" style={{ height: `${val}%` }}>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-slate-900 text-[10px] text-white px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity mb-1 pointer-events-none whitespace-nowrap">
                        {val}% work
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={textVariants}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              Transforming Ideas Into Clean Web Interfaces
              <Sparkles className="w-5 h-5 text-yellow-400" />
            </h3>

            <p className="text-slate-400 leading-relaxed">
              Hello! I'm Yash Bandgar, currently pursuing my Master of Computer Applications (MCA) graduation Completed in 2025. I specialize in designing and engineering high-quality websites using the MERN stack (MongoDB, Express.js, React.js, and Node.js).
            </p>

            <p className="text-slate-400 leading-relaxed">
              My coding journey focuses on building seamless user interfaces alongside robust, scalable backends. I thrive on solving complex backend logic, designing fast database structures, and creating fluid frontend UI animations with tools like Tailwind CSS and Framer Motion.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-sm">Full-Stack Development</h4>
                  <p className="text-xs text-slate-500">Creating scalable frontends & backends in harmony.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-secondary-400 mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-sm">Responsive UI/UX Focus</h4>
                  <p className="text-xs text-slate-500">Ensuring perfect layouts on mobile, tablet, and desktop.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-sm">Database & Performance</h4>
                  <p className="text-xs text-slate-500">Writing optimized database schemas and performant queries.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-white text-sm">Modern Tech Stack</h4>
                  <p className="text-xs text-slate-500">Always learning the latest standards and methodologies.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
