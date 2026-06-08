import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Play, Terminal, Cpu, Database, RefreshCw, X, Minus, Sparkles, 
  ChevronRight, Trash2, Code, Zap, Flame, Award
} from 'lucide-react';

export default function InteractiveConsole() {
  const [activeTab, setActiveTab] = useState('portfolio.js');
  const [theme, setTheme] = useState('dark'); // 'dark' | 'cyberpunk'
  const [isMinimized, setIsMinimized] = useState(false);
  
  // Terminal Tab State
  const [terminalOutput, setTerminalOutput] = useState([
    { type: 'system', text: 'Yash OS v1.2.0 initialized.' },
    { type: 'output', text: 'Type a command or click a quick shortcut below to interact.' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // portfolio.js Tab State
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [runLogs, setRunLogs] = useState([]);
  
  // skills.json Tab State (Interactive sliders)
  const [skills, setSkills] = useState({
    React: 95,
    NodeJS: 90,
    MongoDB: 88,
    Express: 85,
    Tailwind: 92
  });
  const [boostedSkill, setBoostedSkill] = useState(null);

  // Framer Motion 3D Tilt Setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Create smooth spring configs
  const springConfig = { stiffness: 150, damping: 15, mass: 0.8 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);
  const scale = useSpring(1, springConfig);

  const handleMouseMove = (e) => {
    if (isMinimized) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
  };

  const handleMouseEnter = () => {
    if (isMinimized) return;
    scale.set(1.02);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    scale.set(1);
  };

  // Run Code simulation in portfolio.js
  const handleRunCode = () => {
    if (isRunningCode) return;
    setIsRunningCode(true);
    setRunLogs(['$ node portfolio.js']);
    
    const steps = [
      'Compiling portfolio.js...',
      'Connecting to MongoDB Cluster...',
      'DB Connection Successful! (12ms ping)',
      'Initializing Server Router...',
      'GET /api/developer/yash -> 200 OK',
      '✨ Output: "Let\'s build something legendary together!"'
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setRunLogs(prev => [...prev, step]);
        if (index === steps.length - 1) {
          setIsRunningCode(false);
        }
      }, (index + 1) * 350);
    });
  };

  // Run Terminal commands
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    executeCommand(terminalInput.trim());
    setTerminalInput('');
  };

  const executeCommand = (cmd) => {
    const cleanCmd = cmd.toLowerCase().trim();
    const newLogs = [...terminalOutput, { type: 'input', text: cmd }];
    setTerminalOutput(newLogs);
    setIsTyping(true);

    setTimeout(() => {
      let response = '';
      if (cleanCmd === 'help') {
        response = 'Available commands: help, about, skills, clear, neofetch, project-status';
      } else if (cleanCmd === 'clear') {
        setTerminalOutput([]);
        setIsTyping(false);
        return;
      } else if (cleanCmd === 'about') {
        response = 'Yash Bandgar: MCA Student, graduation 2026. Specialized in full-stack MERN engineering, crafting responsive frontend layouts & high-performance backend routing.';
      } else if (cleanCmd === 'skills') {
        response = 'Core technologies:\n- Frontend: React.js, Tailwind CSS, Framer Motion\n- Backend: Node.js, Express.js, JWT, REST APIs\n- Databases: MongoDB, Firebase\n- Tooling: Git, Vite, Postman';
      } else if (cleanCmd === 'neofetch') {
        response = `   /\\_/\\      OS: YashOS 1.2.0\n  ( o.o )     Uptime: 24/7 Coding\n   > ^ <      Shell: zsh on React devtools\n  /  |  \\     CPU: MCA 2026 Grad\n (  ||  )    IDE: VS Code / Tailwind CSS\n  \`-'\`-'      Focus: MERN Full Stack`;
      } else if (cleanCmd === 'project-status') {
        response = 'All Projects Online:\n- 15+ Web apps deployed\n- API responsiveness: 99.8%\n- Animation state: Fluid & Responsive';
      } else {
        response = `zsh: command not found: ${cmd}. Type 'help' for available commands.`;
      }

      setTerminalOutput(prev => [...prev, { type: 'output', text: response }]);
      setIsTyping(false);
    }, 450);
  };

  // Increase slider values
  const handleBoostSkill = (name) => {
    setSkills(prev => ({
      ...prev,
      [name]: Math.min(prev[name] + 1, 100)
    }));
    setBoostedSkill(name);
    setTimeout(() => setBoostedSkill(null), 300);
  };

  // Theme styling definitions
  const themeClasses = theme === 'cyberpunk'
    ? 'border-pink-500/40 shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-slate-950/95'
    : 'border-white/10 shadow-2xl bg-slate-950/70 backdrop-blur-md';

  const accentColor = theme === 'cyberpunk'
    ? 'from-pink-500 to-cyan-500'
    : 'from-primary-500 to-secondary-500';

  const textGradient = theme === 'cyberpunk'
    ? 'text-pink-400'
    : 'text-primary-400';

  return (
    <div 
      className="w-full max-w-[480px] relative z-10 select-none pb-12"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d'
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`w-full rounded-2xl border transition-all duration-300 overflow-hidden ${themeClasses}`}
      >
        {/* Header Bar */}
        <div 
          style={{ transform: 'translateZ(15px)' }}
          className="bg-slate-900/80 px-4 py-3 border-b border-white/5 flex items-center justify-between"
        >
          {/* Windows Action Controls */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                setTerminalOutput([
                  { type: 'system', text: 'Console state rebooted.' },
                  { type: 'output', text: 'System ready.' }
                ]);
                setRunLogs([]);
              }}
              title="Reset Console"
              className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-600 transition-colors flex items-center justify-center text-[8px] text-red-950 font-bold"
            >
              <X className="w-2 h-2 opacity-0 hover:opacity-100" />
            </button>
            <button 
              onClick={() => setIsMinimized(!isMinimized)}
              title={isMinimized ? "Expand" : "Collapse"}
              className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 hover:bg-yellow-600 transition-colors flex items-center justify-center text-[8px] text-yellow-950 font-bold"
            >
              <Minus className="w-2 h-2 opacity-0 hover:opacity-100" />
            </button>
            <button 
              onClick={() => {
                setActiveTab('terminal.sh');
                executeCommand('neofetch');
              }}
              title="Show Details"
              className="w-3.5 h-3.5 rounded-full bg-green-500/80 hover:bg-green-600 transition-colors flex items-center justify-center text-[8px] text-green-950 font-bold"
            >
              <Sparkles className="w-2 h-2 opacity-0 hover:opacity-100" />
            </button>
          </div>

          {/* Current Path Title */}
          <div className="text-[11px] font-mono text-slate-400">
            yash@pc: ~/src/{activeTab}
          </div>

          {/* Theme Switcher Button */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'cyberpunk' : 'dark')}
            className={`p-1.5 rounded-lg border border-white/5 bg-slate-900/50 hover:bg-slate-800 transition-colors flex items-center gap-1 text-[10px] font-semibold text-slate-300 hover:text-white`}
          >
            {theme === 'cyberpunk' ? (
              <>
                <Zap className="w-3 h-3 text-pink-400 fill-pink-400" />
                <span className="hidden sm:inline text-pink-400">Cyber</span>
              </>
            ) : (
              <>
                <Code className="w-3 h-3 text-cyan-400" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>

        {/* Tab Selection Area */}
        <AnimatePresence>
          {!isMinimized && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-b border-white/5 bg-slate-900/40 flex"
            >
              {[
                { id: 'portfolio.js', label: 'portfolio.js', icon: Code, color: 'text-yellow-400' },
                { id: 'terminal.sh', label: 'terminal.sh', icon: Terminal, color: 'text-emerald-400' },
                { id: 'skills.json', label: 'skills.json', icon: Database, color: 'text-cyan-400' },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono border-r border-white/5 transition-colors duration-200 relative ${
                      isActive ? 'bg-slate-950/80 text-white font-medium' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900/20'
                    }`}
                  >
                    <TabIcon className={`w-3.5 h-3.5 ${tab.color}`} />
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${accentColor}`}
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card Body */}
        <AnimatePresence mode="wait">
          {isMinimized ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 flex justify-between items-center bg-slate-950/80"
            >
              <span className="text-xs font-mono text-slate-500 italic">Console minimized...</span>
              <button 
                onClick={() => setIsMinimized(false)}
                className={`px-3 py-1 rounded-md text-xs font-semibold text-white bg-gradient-to-r ${accentColor} shadow-md`}
              >
                Restore
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-5 font-mono text-xs leading-relaxed bg-slate-950/40 relative min-h-[300px] flex flex-col justify-between"
              style={{ transform: 'translateZ(25px)' }}
            >
              {/* TAB 1: portfolio.js */}
              {activeTab === 'portfolio.js' && (
                <div className="flex flex-col h-full justify-between flex-grow">
                  <div className="space-y-1.5 text-slate-300 select-text">
                    <div>
                      <span className="text-pink-400">const</span> developer = &#123;
                    </div>
                    <div className="pl-4">
                      name: <span className={theme === 'cyberpunk' ? 'text-pink-300' : 'text-yellow-300'}>"Yash Bandgar"</span>,
                    </div>
                    <div className="pl-4">
                      role: <span className={theme === 'cyberpunk' ? 'text-cyan-300' : 'text-yellow-300'}>"MERN Stack Developer"</span>,
                    </div>
                    <div className="pl-4">
                      skills: [<span className="text-cyan-400">"React"</span>, <span className="text-green-400">"Node"</span>, <span className="text-emerald-400">"MongoDB"</span>],
                    </div>
                    <div className="pl-4">
                      mcaGraduation: <span className="text-purple-400">2026</span>,
                    </div>
                    <div className="pl-4 text-slate-500">
                      // Translates layouts into performance code
                    </div>
                    <div className="pl-4">
                      buildAwesomeApp: () =&gt; <span className="text-pink-400">new</span> <span className="text-cyan-400">App</span>()
                    </div>
                    <div>&#125;;</div>
                  </div>

                  {/* Run Code Area */}
                  <div className="mt-4 border-t border-white/5 pt-4">
                    {runLogs.length > 0 && (
                      <div className="mb-3 p-2.5 rounded-lg bg-slate-950/90 border border-white/5 text-[10px] space-y-1 text-slate-400 max-h-[100px] overflow-y-auto font-mono scrollbar-thin">
                        {runLogs.map((log, index) => (
                          <div 
                            key={index}
                            className={log.startsWith('✨') ? 'text-emerald-400 font-bold' : log.startsWith('$') ? 'text-cyan-400' : ''}
                          >
                            {log}
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      onClick={handleRunCode}
                      disabled={isRunningCode}
                      className={`w-full py-2 px-4 rounded-xl border border-white/10 hover:border-white/20 font-semibold text-white bg-gradient-to-r ${accentColor} hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/25`}
                    >
                      {isRunningCode ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Running Node.js...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Run portfolio.js</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: terminal.sh */}
              {activeTab === 'terminal.sh' && (
                <div className="flex flex-col justify-between flex-grow h-full">
                  {/* Console logs */}
                  <div className="flex-grow overflow-y-auto space-y-2 mb-3 max-h-[200px] scrollbar-thin pr-1 text-left select-text">
                    {terminalOutput.map((log, index) => (
                      <div key={index} className="text-[11px] leading-relaxed">
                        {log.type === 'input' && (
                          <div className="flex items-center text-cyan-400">
                            <ChevronRight className="w-3 h-3 flex-shrink-0" />
                            <span className="ml-0.5">{log.text}</span>
                          </div>
                        )}
                        {log.type === 'output' && (
                          <pre className="text-slate-300 font-mono whitespace-pre-wrap pl-3 border-l border-white/5 mt-0.5">
                            {log.text}
                          </pre>
                        )}
                        {log.type === 'system' && (
                          <div className="text-purple-400 font-semibold pl-3">
                            {log.text}
                          </div>
                        )}
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-center text-slate-500 animate-pulse pl-3 text-[10px]">
                        <span>Executing pipeline...</span>
                      </div>
                    )}
                  </div>

                  {/* Predefined terminal shortcuts */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {['neofetch', 'about', 'skills', 'project-status', 'clear'].map((cmd) => (
                        <button
                          key={cmd}
                          onClick={() => executeCommand(cmd)}
                          className="px-2 py-1 rounded bg-slate-900 border border-white/5 hover:border-white/10 text-[10px] text-slate-400 hover:text-white transition-colors"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>

                    {/* Manual entry input */}
                    <form onSubmit={handleTerminalSubmit} className="flex gap-2">
                      <div className="flex-grow relative flex items-center bg-slate-900 border border-white/5 rounded-lg px-2">
                        <Terminal className="w-3 h-3 text-slate-500 mr-1.5" />
                        <input
                          type="text"
                          value={terminalInput}
                          onChange={(e) => setTerminalInput(e.target.value)}
                          placeholder="Type 'help'..."
                          className="w-full bg-transparent text-[11px] text-white placeholder-slate-600 focus:outline-none py-1.5 font-mono"
                        />
                      </div>
                      <button
                        type="submit"
                        className={`px-3 py-1.5 rounded-lg border border-white/10 text-white bg-slate-900 hover:bg-slate-800 text-[10px] font-bold active:scale-95 transition-transform`}
                      >
                        Send
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* TAB 3: skills.json */}
              {activeTab === 'skills.json' && (
                <div className="flex flex-col justify-between flex-grow h-full">
                  <div className="space-y-4">
                    <div className="text-[10px] text-slate-500 flex justify-between items-center mb-1">
                      <span>JSON Database Document</span>
                      <span className="flex items-center gap-1 text-[9px] text-cyan-400 bg-cyan-950/30 px-1.5 py-0.5 rounded border border-cyan-900/40">
                        <Database className="w-2.5 h-2.5" /> Live Edit
                      </span>
                    </div>

                    <div className="space-y-3">
                      {Object.entries(skills).map(([name, val]) => (
                        <div key={name} className="space-y-1 relative group">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="text-slate-300 font-bold">"{name}"</span>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-500 text-[10px]">:</span>
                              <span className={`font-mono font-bold ${boostedSkill === name ? 'text-yellow-400 scale-105' : 'text-slate-300'} transition-transform`}>
                                {val}%
                              </span>
                              <button 
                                onClick={() => handleBoostSkill(name)}
                                className="opacity-0 group-hover:opacity-100 focus:opacity-100 px-1 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-[9px] text-yellow-500 border border-white/5 transition-opacity"
                                title="Boost level"
                              >
                                <Flame className="w-3 h-3 fill-yellow-500/20 text-yellow-500" />
                              </button>
                            </div>
                          </div>
                          
                          {/* Slider / Bar */}
                          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                              className={`h-full bg-gradient-to-r ${accentColor}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${val}%` }}
                              transition={{ duration: 0.5, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-white/5 pt-4 text-[10px] text-slate-500 leading-relaxed text-left flex gap-2 items-start bg-slate-900/30 p-2.5 rounded-lg border border-white/5">
                    <Award className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span>
                      Interactive Skill Levels: Hover over a skill node and click the flame icon to increase/boost the experience level.
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
