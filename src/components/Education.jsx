import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, School } from 'lucide-react';

const educationList = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Postgraduate Program',
    timeline: '2023 - 2025',
    description: 'Specializing in advanced software engineering, cloud computing, database optimization, and high-performance full-stack architectures. Maintained consistent high academic standing.',
    highlights: ['Advanced DBMS', 'Software Architecture', 'Cloud Application Development']
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Undergraduate Program',
    timeline: '2021 - 2023',
    description: 'Acquired a strong baseline in computer science, software programming (OOP, C++, Java), database management systems, and core web technology principles (HTML, CSS, JavaScript).',
    highlights: ['Data Structures & Algorithms', 'Object Oriented Programming', 'Relational Databases']
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-dark-950/40">
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-xs font-semibold text-primary-400 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Timeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Education <span className="text-gradient-primary">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto pl-8 sm:pl-0">

          {/* Vertical Center Line (Desktop center, Mobile left) */}
          <div className="absolute left-[8px] sm:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary-550 via-secondary-500 to-transparent -translate-x-1/2" />

          {/* Cards Loop */}
          <div className="space-y-12">
            {educationList.map((edu, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={edu.id} className="relative flex flex-col sm:flex-row items-center justify-between w-full">

                  {/* Timeline Node marker */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
                    className="absolute left-[8px] sm:left-1/2 top-4 sm:top-1/2 w-4.5 h-4.5 rounded-full bg-dark-950 border-4 border-primary-500 -translate-x-1/2 -translate-y-1/2 z-20 shadow-md shadow-primary-500/40"
                  />

                  {/* Spacer / Layout Block for desktop alignment */}
                  <div className={`w-full sm:w-[45%] hidden sm:block ${isEven ? 'order-1' : 'order-2'}`} />

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                    className={`w-full sm:w-[45%] glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors shadow-lg relative ${isEven ? 'order-2 sm:order-2' : 'order-1 sm:order-1'
                      }`}
                  >
                    {/* Date Ribbon */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-[10px] font-bold text-slate-300 mb-4">
                      <Calendar className="w-3 h-3 text-primary-400" />
                      {edu.timeline}
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1">
                      {edu.degree}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4 font-medium">
                      <School className="w-3.5 h-3.5 text-secondary-400" />
                      {edu.institution}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 mb-5 leading-relaxed">
                      {edu.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-1.5">
                      {edu.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-0.5 rounded text-[9px] font-medium bg-primary-500/5 border border-primary-500/10 text-primary-300 flex items-center gap-1"
                        >
                          <BookOpen className="w-2.5 h-2.5" />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
