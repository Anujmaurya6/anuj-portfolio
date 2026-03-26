import { useState } from "react";
import SpotlightCard from "../effects/SpotlightCard";
import { motion } from "framer-motion";
import { Github as GithubIcon, Linkedin, Twitter, ExternalLink, Code2, Terminal, BrainCircuit, Activity, Flame, ShieldCheck, Database, LayoutTemplate, Cpu, Layers } from "lucide-react";

export default function Github() {
  const GITHUB_USERNAME = "Anujmaurya6";
  const [, setRetryKey] = useState(0);

  // Social Links mapping
  const socialLinks = [
    {
      name: "LinkedIn",
      label: "Professional Network",
      icon: <Linkedin size={24} className="text-[#0A66C2]" />,
      url: "https://www.linkedin.com/in/anuj-maurya-91611823a",
      color: "hover:border-[#0A66C2]/50 hover:shadow-[0_0_30px_rgba(10,102,194,0.15)]"
    },
    {
      name: "GitHub",
      label: "Code & Projects",
      icon: <GithubIcon size={24} className="text-white" />,
      url: `https://github.com/${GITHUB_USERNAME}`,
      color: "hover:border-zinc-400/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
    },
    {
      name: "Twitter / X",
      label: "Tech Thoughts",
      icon: <Twitter size={24} className="text-[#1DA1F2]" />,
      url: "https://twitter.com/@Anuj85914",
      color: "hover:border-[#1DA1F2]/50 hover:shadow-[0_0_30px_rgba(29,161,242,0.15)]"
    }
  ];

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">Activity & Presence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            Consistency, code, and continuous learning.
          </motion.p>
        </div>

        {/* Top 2x2 Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          
          {/* GitHub Streak */}
          <SpotlightCard className="h-full">
            <div className="h-full p-8 bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-zinc-800/80 flex flex-col items-center justify-center transition-all duration-300 hover:border-sky-500/30 hover:shadow-[0_0_40px_rgba(14,165,233,0.1)] group relative">
              <h3 className="text-zinc-400 text-sm font-semibold mb-6 flex items-center gap-2 uppercase tracking-wider group-hover:text-sky-400 transition-colors w-full text-left">
                <Flame size={18} className="text-orange-500" /> GitHub Streak
              </h3>
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=dark&hide_border=true&background=transparent&ring=0ea5e9&fire=0ea5e9&currStreakNum=ffffff`}
                alt="GitHub Streak"
                loading="lazy"
                className="w-full max-w-[500px] h-auto object-contain min-h-[180px] drop-shadow-lg"
                onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
              />
              <div className="hidden flex-col items-center justify-center h-full text-zinc-500 text-sm py-10">
                <p>Unable to load streak data</p>
                <button onClick={() => setRetryKey(k => k + 1)} className="mt-2 text-sky-500 hover:underline">Retry</button>
              </div>
            </div>
          </SpotlightCard>

          {/* Dev Insight Panel */}
          <SpotlightCard className="h-full">
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="h-full p-8 bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-zinc-800/80 flex flex-col transition-all duration-300 hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)] group relative overflow-hidden block cursor-pointer">
              <div className="absolute -right-6 -top-6 text-zinc-800/50 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
                <BrainCircuit size={140} strokeWidth={1} />
              </div>
              
              <h3 className="text-zinc-400 text-sm font-semibold mb-8 flex items-center gap-2 uppercase tracking-wider group-hover:text-violet-400 transition-colors relative z-10 w-full text-left">
                <ShieldCheck size={18} className="text-violet-500" /> Dev Insights
              </h3>
              
              <div className="space-y-8 relative z-10 flex-1 flex flex-col justify-center">
                <div className="group/item">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1.5 font-bold transition-colors group-hover/item:text-zinc-400">Total Projects</p>
                  <p className="text-4xl font-black text-white flex items-baseline gap-1 tracking-tight">
                    7<span className="text-violet-500 text-2xl font-bold">+</span>
                  </p>
                </div>
                
                <div className="group/item">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2.5 font-bold transition-colors group-hover/item:text-zinc-400">Tech Focus</p>
                  <div className="flex flex-wrap gap-2">
                    {["Java", "Spring Boot", "MERN Stack", "React", "Node", "AI"].map(tech => (
                      <span key={tech} className="px-3 py-1 bg-zinc-800/60 border border-zinc-700/50 rounded-md text-[11px] text-zinc-300 font-semibold shadow-sm backdrop-blur-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="group/item">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-2 font-bold transition-colors group-hover/item:text-zinc-400">Current Learning</p>
                  <p className="text-sm text-zinc-300 font-medium leading-relaxed border-l-2 border-violet-500/80 pl-3 py-0.5">
                    Machine Learning &<br/>Backend Scaling
                  </p>
                </div>
              </div>
            </a>
          </SpotlightCard>

          {/* Tech Identity Card */}
          <SpotlightCard className="h-full">
            <div className="h-full p-8 bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-zinc-800/80 transition-all duration-300 hover:border-fuchsia-500/30 hover:shadow-[0_0_40px_rgba(217,70,239,0.1)] group flex flex-col justify-center relative overflow-hidden">
              <h3 className="text-zinc-400 text-sm font-semibold mb-8 flex items-center gap-2 uppercase tracking-wider group-hover:text-fuchsia-400 transition-colors">
                <Database size={18} className="text-fuchsia-500" /> Tech Identity
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/30">
                  <div className="p-2.5 bg-fuchsia-500/20 text-fuchsia-400 rounded-lg"><Database size={20} /></div>
                  <div>
                    <h4 className="text-white text-sm font-bold">Backend Dev</h4>
                    <p className="text-zinc-500 text-xs text-nowrap">Java + Spring Boot</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/30">
                  <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-lg"><Layers size={20} /></div>
                  <div>
                    <h4 className="text-white text-sm font-bold">MERN Stack</h4>
                    <p className="text-zinc-500 text-xs">React + Node + MongoDB</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/30">
                  <div className="p-2.5 bg-sky-500/20 text-sky-400 rounded-lg"><LayoutTemplate size={20} /></div>
                  <div>
                    <h4 className="text-white text-sm font-bold">Full Stack</h4>
                    <p className="text-zinc-500 text-xs">React + APIs</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-zinc-800/30 rounded-xl border border-zinc-700/30">
                  <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-lg"><Cpu size={20} /></div>
                  <div>
                    <h4 className="text-white text-sm font-bold">AI Learner</h4>
                    <p className="text-zinc-500 text-xs">Machine Learning</p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Consistency Meter */}
          <SpotlightCard className="h-full">
            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="h-full p-8 bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-zinc-800/80 transition-all duration-300 hover:border-amber-500/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.1)] group flex flex-col justify-center relative overflow-hidden block cursor-pointer">
              <div className="absolute -right-6 -bottom-6 text-zinc-800/30 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
                <Activity size={180} strokeWidth={1.5} />
              </div>
              
              <h3 className="text-zinc-400 text-sm font-semibold mb-8 flex items-center gap-2 uppercase tracking-wider group-hover:text-amber-400 transition-colors relative z-10 w-full">
                <Activity size={18} className="text-amber-500" /> Consistency Meter
              </h3>
              
              <div className="flex items-center justify-between px-4 sm:px-10 relative z-10">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="62" className="stroke-zinc-800/80" strokeWidth="14" fill="none" />
                    <motion.circle 
                      cx="72" cy="72" r="62" 
                      className="stroke-amber-500 drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]" 
                      strokeWidth="14" 
                      fill="none" 
                      strokeDasharray="389.5" 
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 389.5 }}
                      whileInView={{ strokeDashoffset: 389.5 * 0.15 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-white">85<span className="text-amber-500 text-xl">%</span></span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-5xl text-white font-black">24<span className="text-zinc-500 text-base font-bold ml-1">/ 30</span></h4>
                    <p className="text-zinc-400 text-xs font-semibold tracking-wider uppercase mt-2">Active Days</p>
                  </div>
                  <div>
                    <h4 className="text-emerald-400 text-2xl font-bold flex items-center gap-1.5">+12% <Activity size={16} /></h4>
                    <p className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase mt-1">Weekly Commit Peak</p>
                  </div>
                </div>
              </div>

            </a>
          </SpotlightCard>
        </div>

        {/* Social Presence Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialLinks.map((social, index) => (
            <motion.a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              key={social.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5 }}
              className={`p-6 bg-zinc-900/50 backdrop-blur-xl rounded-2xl border border-zinc-800/80 flex items-center justify-between group transition-all duration-300 ${social.color} shadow-xl relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="flex items-center gap-5 relative z-10">
                <div className="w-14 h-14 flex items-center justify-center bg-zinc-800/80 border border-zinc-700/50 rounded-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  {social.icon}
                </div>
                <div>
                  <h4 className="text-white tracking-wide font-bold text-base md:text-lg mb-1 group-hover:text-sky-300 transition-colors">{social.name}</h4>
                  <p className="text-zinc-400 text-xs font-semibold">{social.label}</p>
                </div>
              </div>
              <ExternalLink size={18} className="text-zinc-600 group-hover:text-white transition-colors relative z-10" />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
