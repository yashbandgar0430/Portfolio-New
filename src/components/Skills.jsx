import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Database, ShieldCheck, Chrome, Globe } from 'lucide-react';

const skills = [
  { name: 'React.js', category: 'Frontend', level: 90, color: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-500/30', glow: 'shadow-cyan-500/10', text: 'text-cyan-400' },
  { name: 'Next.js', category: 'Frontend', level: 88, color: 'from-slate-100/10 to-slate-900/40', border: 'border-slate-200/30', glow: 'shadow-slate-200/10', text: 'text-white' },
  { name: 'Node.js', category: 'Backend', level: 85, color: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/30', glow: 'shadow-green-500/10', text: 'text-green-400' },
  { name: 'Express.js', category: 'Backend', level: 80, color: 'from-slate-500/20 to-slate-400/20', border: 'border-slate-500/30', glow: 'shadow-slate-400/10', text: 'text-slate-300' },
  { name: 'MongoDB', category: 'Database', level: 85, color: 'from-emerald-500/20 to-green-500/20', border: 'border-emerald-500/30', glow: 'shadow-emerald-500/10', text: 'text-emerald-400' },
  { name: 'JavaScript', category: 'Language', level: 90, color: 'from-yellow-500/20 to-amber-500/20', border: 'border-yellow-500/30', glow: 'shadow-yellow-500/10', text: 'text-yellow-400' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95, color: 'from-teal-500/20 to-cyan-500/20', border: 'border-teal-500/30', glow: 'shadow-teal-500/10', text: 'text-teal-400' },
  { name: 'Vercel', category: 'Services', level: 90, color: 'from-indigo-500/20 to-purple-500/20', border: 'border-indigo-500/30', glow: 'shadow-indigo-500/10', text: 'text-indigo-400' },
  { name: 'Firebase', category: 'Services', level: 75, color: 'from-orange-500/20 to-amber-500/20', border: 'border-orange-500/30', glow: 'shadow-orange-500/10', text: 'text-orange-400' },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Frontend': return <Chrome className="w-4 h-4 text-cyan-400" />;
      case 'Backend': return <Cpu className="w-4 h-4 text-green-400" />;
      case 'Database': return <Database className="w-4 h-4 text-emerald-400" />;
      case 'Language': return <Terminal className="w-4 h-4 text-yellow-400" />;
      case 'Services': return <Globe className="w-4 h-4 text-indigo-400" />;
      default: return <ShieldCheck className="w-4 h-4 text-orange-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-950/40">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-xs font-semibold text-primary-400 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Technical <span className="text-gradient-primary">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass-card rounded-2xl p-6 border ${skill.border} shadow-lg ${skill.glow} flex flex-col justify-between h-48 relative overflow-hidden group`}
            >
              {/* Card Hover Glow Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div>
                <div className="flex justify-between items-center mb-4 relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">
                    {skill.category}
                  </span>
                  <div className="p-1.5 rounded-lg bg-slate-900/80 border border-white/5">
                    {getCategoryIcon(skill.category)}
                  </div>
                </div>

                <h3 className={`text-xl font-bold ${skill.text} relative z-10 mb-1 group-hover:text-white transition-colors`}>
                  {skill.name}
                </h3>
              </div>

              {/* Progress Bar Container */}
              <div className="relative z-10 mt-auto">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-slate-400">Proficiency</span>
                  <span className="text-xs font-bold text-slate-200">{skill.level}%</span>
                </div>
                
                {/* Horizontal Progress Track */}
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r from-primary-400 to-secondary-500`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
