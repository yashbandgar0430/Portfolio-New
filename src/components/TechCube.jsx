import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Cpu, Terminal, Layers, Sparkles, Award, User, X, ChevronRight, Zap
} from 'lucide-react';

export default function TechCube() {
  const [rotation, setRotation] = useState({ x: -20, y: 35 });
  const [selectedFace, setSelectedFace] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const prevMouseRef = useRef({ x: 0, y: 0 });
  const mouseDownPos = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Auto rotation state
  useEffect(() => {
    if (isDragging || selectedFace) return;
    
    const interval = setInterval(() => {
      setRotation(prev => ({
        x: prev.x + 0.15,
        y: (prev.y + 0.2) % 360
      }));
    }, 16); // ~60 FPS
    
    return () => clearInterval(interval);
  }, [isDragging, selectedFace]);

  // Handle snapping rotation when a face is clicked
  const handleFaceClick = (faceId) => {
    if (selectedFace === faceId) {
      setSelectedFace(null);
      return;
    }
    
    setSelectedFace(faceId);
    
    // Snap to face rotation coordinates
    switch (faceId) {
      case 'react': // Front
        setRotation({ x: 0, y: 0 });
        break;
      case 'express': // Right
        setRotation({ x: 0, y: -90 });
        break;
      case 'node': // Back
        setRotation({ x: 0, y: -180 });
        break;
      case 'mongodb': // Left
        setRotation({ x: 0, y: 90 });
        break;
      case 'tailwind': // Top
        setRotation({ x: -90, y: 0 });
        break;
      case 'profile': // Bottom
        setRotation({ x: 90, y: 0 });
        break;
      default:
        break;
    }
  };

  // Mouse Drag Handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    prevMouseRef.current = { x: e.clientX, y: e.clientY };
    mouseDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - prevMouseRef.current.x;
    const deltaY = e.clientY - prevMouseRef.current.y;
    
    setRotation(prev => ({
      x: prev.x - deltaY * 0.4,
      y: prev.y + deltaX * 0.4
    }));
    
    prevMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = (e, faceId) => {
    setIsDragging(false);
    const dist = Math.hypot(e.clientX - mouseDownPos.current.x, e.clientY - mouseDownPos.current.y);
    if (dist < 6) {
      handleFaceClick(faceId);
    }
  };

  // Touch Drag Handlers (Mobile Support)
  const handleTouchStart = (e) => {
    setIsDragging(true);
    const touch = e.touches[0];
    prevMouseRef.current = { x: touch.clientX, y: touch.clientY };
    mouseDownPos.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - prevMouseRef.current.x;
    const deltaY = touch.clientY - prevMouseRef.current.y;
    
    setRotation(prev => ({
      x: prev.x - deltaY * 0.4,
      y: prev.y + deltaX * 0.4
    }));
    
    prevMouseRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e, faceId) => {
    setIsDragging(false);
    const touch = e.changedTouches[0];
    const dist = Math.hypot(touch.clientX - mouseDownPos.current.x, touch.clientY - mouseDownPos.current.y);
    if (dist < 6) {
      handleFaceClick(faceId);
    }
  };

  // Global mouse up safety trigger
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  const faces = [
    {
      id: 'react',
      title: 'Next.js & React',
      icon: (
        <div className="relative flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-cyan-400 animate-spin-slow">
            <ellipse cx="50" cy="50" rx="8" ry="22" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(0 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="22" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="22" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 50 50)" />
            <circle cx="50" cy="50" r="3.5" fill="currentColor" />
          </svg>
          <svg viewBox="0 0 100 100" className="w-8 h-8 text-white absolute bg-slate-950 rounded-full p-1 border border-white/10">
            <path d="M30 70V30L65 70H70V30" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ),
      color: 'cyan',
      borderColor: 'border-cyan-500/50 hover:border-cyan-400',
      textColor: 'text-cyan-400',
      bgGrad: 'from-cyan-950/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(34,211,238,0.2),0_0_15px_rgba(34,211,238,0.1)]',
      transform: 'rotateY(0deg) translateZ(96px)',
      description: 'Frontend frameworks and core application layers. Proficient in React.js and Next.js, implementing Server-Side Rendering (SSR), Static Site Generation (SSG), React Server Components (RSC), and dynamic Routing structures.',
      stats: { Experience: '95%', Rendering: 'SSR/SSG/ISR', Projects: '12+ Deployed' }
    },
    {
      id: 'express',
      title: 'Node & Express',
      icon: <Terminal className="w-16 h-16 text-green-400 filter drop-shadow-[0_0_8px_rgba(74,222,128,0.3)]" />,
      color: 'green',
      borderColor: 'border-green-500/50 hover:border-green-400',
      textColor: 'text-green-400',
      bgGrad: 'from-green-950/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(74,222,128,0.2),0_0_15px_rgba(74,222,128,0.1)]',
      transform: 'rotateY(90deg) translateZ(96px)',
      description: 'Scalable server ecosystems and routing APIs. Proficient in Node.js asynchronous runtimes, Express.js web frameworks, token validations, secure JWT middlewares, and high-throughput controller architectures.',
      stats: { Experience: '90%', Core: 'Express REST', APIs: 'REST & Websockets' }
    },
    {
      id: 'node',
      title: 'Vercel & DevOps',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-white filter drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]">
          <polygon points="50,15 90,85 10,85" fill="currentColor" />
        </svg>
      ),
      color: 'slate',
      borderColor: 'border-slate-500/50 hover:border-slate-400',
      textColor: 'text-slate-300',
      bgGrad: 'from-slate-800/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(255,255,255,0.1),0_0_15px_rgba(255,255,255,0.05)]',
      transform: 'rotateY(180deg) translateZ(96px)',
      description: 'Cloud deployment platforms and automated pipelines. Expert in configuring Git and GitHub-based CI/CD workflows, serverless functions, environment setups, custom domains, and Vercel edge networks.',
      stats: { Experience: '90%', Platforms: 'Vercel/Netlify', Pipelines: 'CI/CD Automated' }
    },
    {
      id: 'mongodb',
      title: 'MongoDB',
      icon: <Database className="w-16 h-16 text-emerald-400 filter drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]" />,
      color: 'emerald',
      borderColor: 'border-emerald-500/50 hover:border-emerald-400',
      textColor: 'text-emerald-400',
      bgGrad: 'from-emerald-950/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(16,185,129,0.2),0_0_15px_rgba(16,185,129,0.1)]',
      transform: 'rotateY(-90deg) translateZ(96px)',
      description: 'A flexible, document-driven NoSQL schema database. Expert in constructing index optimizations, database schemas, Mongoose integrations, aggregation reporting, and transaction consistency locks.',
      stats: { Experience: '85%', Queries: 'Highly Index-Optimized', Databases: '8+ Active' }
    },
    {
      id: 'tailwind',
      title: 'Tailwind CSS',
      icon: <Sparkles className="w-16 h-16 text-teal-400 filter drop-shadow-[0_0_8px_rgba(45,212,191,0.3)]" />,
      color: 'teal',
      borderColor: 'border-teal-500/50 hover:border-teal-400',
      textColor: 'text-teal-400',
      bgGrad: 'from-teal-950/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(45,212,191,0.2),0_0_15px_rgba(45,212,191,0.1)]',
      transform: 'rotateX(90deg) translateZ(96px)',
      description: 'A utility-first modern CSS framework. Proficient in styling interactive components, building complex layout systems (Flexbox and CSS Grid), fluid breakpoint scaling, and custom transitions.',
      stats: { Experience: '92%', Design: 'Modern Clean UI', Layouts: 'Perfect Responsive' }
    },
    {
      id: 'profile',
      title: 'Yash Bandgar',
      icon: <Award className="w-16 h-16 text-purple-400 filter drop-shadow-[0_0_8px_rgba(168,85,247,0.3)]" />,
      color: 'purple',
      borderColor: 'border-purple-500/50 hover:border-purple-400',
      textColor: 'text-purple-400',
      bgGrad: 'from-purple-950/80 via-slate-900/90 to-slate-950/95',
      glow: 'shadow-[inset_0_0_20px_rgba(168,85,247,0.2),0_0_15px_rgba(168,85,247,0.1)]',
      transform: 'rotateX(-90deg) translateZ(96px)',
      description: 'Currently pursuing a Master of Computer Applications (MCA), scheduled to graduate in 2026. A highly passionate MERN stack developer dedicated to learning performant practices and design solutions.',
      stats: { Coding: 'Daily Dev', Availability: 'Open to Work', Graduation: '2026 MCA' }
    }
  ];

  const activeFace = faces.find(f => f.id === selectedFace);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-[450px]" ref={containerRef}>
      {/* Instructions Overlay */}
      <div className="text-[11px] font-mono text-slate-500 text-center mb-6 max-w-[280px]">
        Drag to spin the 3D Tech Cube. Click on any face to view detailed technology details.
      </div>

      {/* 3D Space */}
      <div 
        className="w-64 h-64 flex items-center justify-center relative select-none pb-4"
        style={{ perspective: 1200 }}
      >
        <motion.div
          animate={{ rotateX: rotation.x, rotateY: rotation.y }}
          transition={
            isDragging || (!isDragging && !selectedFace)
              ? { type: 'tween', ease: 'linear', duration: 0.016 }
              : { type: 'spring', stiffness: 75, damping: 15 }
          }
          className="w-48 h-48 relative cursor-grab active:cursor-grabbing"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {faces.map((face) => (
            <div
              key={face.id}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={(e) => handleMouseUp(e, face.id)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={(e) => handleTouchEnd(e, face.id)}
              style={{
                transform: face.transform,
                backfaceVisibility: 'hidden',
                transformStyle: 'preserve-3d'
              }}
              className={`absolute w-full h-full border rounded-2xl bg-gradient-to-tr ${face.bgGrad} ${face.borderColor} ${face.glow} transition-colors duration-300 flex flex-col items-center justify-center gap-4 p-4`}
            >
              {/* Mesh background grid decoration */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 rounded-2xl pointer-events-none" />

              {/* Graphic Icon Area */}
              <div style={{ transform: 'translateZ(25px)' }} className="flex items-center justify-center">
                {face.icon}
              </div>

              {/* Label */}
              <div 
                style={{ transform: 'translateZ(10px)' }} 
                className={`text-sm font-bold font-mono tracking-wider ${face.textColor}`}
              >
                {face.title}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide out Holographic Projection Details Panel */}
      <div className="w-full mt-6 h-56 relative overflow-hidden px-2">
        <AnimatePresence mode="wait">
          {activeFace ? (
            <motion.div
              key={activeFace.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className={`w-full rounded-2xl border bg-slate-950/80 p-5 font-mono text-xs text-left relative flex flex-col justify-between h-full border-${activeFace.color}-500/35 shadow-[0_0_20px_rgba(255,255,255,0.02)]`}
            >
              {/* Top Details Header */}
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-cyan-400 animate-ping`} />
                    <span className={`font-bold uppercase tracking-widest text-[11px] ${activeFace.textColor}`}>
                      {activeFace.title} MODULE
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedFace(null)}
                    className="p-1 rounded-md bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-[11px] leading-relaxed select-text">
                  {activeFace.description}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 mt-2 text-[10px]">
                {Object.entries(activeFace.stats).map(([key, val]) => (
                  <div key={key} className="bg-slate-900/60 rounded px-2 py-1 border border-white/5">
                    <div className="text-slate-500 font-semibold uppercase text-[8px]">{key}</div>
                    <div className={`font-bold ${activeFace.textColor}`}>{val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full rounded-2xl border border-white/5 bg-slate-950/20 p-5 font-mono text-xs text-slate-500 flex flex-col items-center justify-center h-full text-center"
            >
              <Zap className="w-8 h-8 text-slate-600 mb-3 animate-pulse-slow" />
              <div className="font-semibold uppercase tracking-wider text-[9px] mb-1">Diagnostics Idle</div>
              <div className="text-[10px] max-w-[220px]">
                Select a cube node to project full developer technical metrics.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
