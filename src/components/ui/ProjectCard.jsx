import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Github, ExternalLink, Target, Zap, Trophy, ChevronLeft, ChevronRight, Rocket, Sparkles, CheckCircle2 } from "lucide-react";

// Magnetic Navigation Button Component
const NavButton = ({ onClick, direction, icon: Icon }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x * 0.4);
    mouseY.set(y * 0.4);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.1, x: direction === 'left' ? 5 : -5 }}
      whileTap={{ scale: 0.9 }}
      className={`p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl transition-shadow hover:shadow-sky-500/40 group/btn`}
    >
      <div className="absolute inset-0 rounded-full bg-sky-500/0 group-hover/btn:bg-sky-500/10 transition-colors" />
      <Icon size={20} className="relative z-10 group-hover/btn:text-sky-300 transition-colors" />
    </motion.button>
  );
};

// Removed aggressive TiltCard 3D calculations for performance
const TiltCard = ({ children }) => {
  return <>{children}</>;
};

const ProjectSlider = ({ images, variant }) => {
  const [index, setIndex] = useState(0);
  const isMajor = variant === 'major';
  const isFeatured = variant === 'featured';
  const isHackathon = variant === 'hackathon';
  const showArrows = isMajor || isHackathon || isFeatured || (variant === 'minor' && images.length > 1);

  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="relative h-40 md:h-48 overflow-hidden bg-zinc-950/80 flex items-center justify-center p-3 rounded-t-2xl border-b border-zinc-800/50">
        <img src={Array.isArray(images) ? images[0] : images} alt="Project" loading="lazy" className="w-full h-full object-contain drop-shadow-lg filter group-hover:brightness-110 transition-all" />
      </div>
    );
  }

  const next = (e) => { e.stopPropagation(); setIndex((prev) => (prev + 1) % images.length); };
  const prev = (e) => { e.stopPropagation(); setIndex((prev) => (prev - 1 + images.length) % images.length); };

  return (
    <div className={`relative group/slider overflow-hidden bg-zinc-950 ${isFeatured ? 'h-44 md:h-56' : 'h-48'}`}>
      {/* Slider Container with Side Previews */}
      <div 
        className="flex w-full h-full transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1)" 
        style={{ 
          transform: `translateX(-${index * 88}%)`, 
          paddingLeft: '6%',
          paddingRight: '6%' 
        }}
      >
        {images.map((img, i) => (
          <div 
            key={i} 
            className="min-w-[88%] h-full shrink-0 px-1.5 transition-all duration-500"
            style={{ 
              filter: index === i ? 'none' : 'blur(2px) grayscale(30%)',
              opacity: index === i ? 1 : 0.5,
              scale: index === i ? 1 : 0.95
            }}
          >
            <div className="w-full h-full bg-zinc-900/90 backdrop-blur-md rounded-xl border border-zinc-800/50 p-2 md:p-3 flex items-center justify-center shadow-inner overflow-hidden">
              <img src={img} alt="Project Screenshot" loading="lazy" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Navigation Buttons */}
      {showArrows && (
        <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
          <div className="pointer-events-auto">
            <NavButton onClick={prev} direction="left" icon={ChevronLeft} />
          </div>
          <div className="pointer-events-auto">
            <NavButton onClick={next} direction="right" icon={ChevronRight} />
          </div>
        </div>
      )}

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setIndex(i); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === i ? "w-6 bg-sky-500" : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* ============================
   FEATURED PROJECT CARD
   ============================ */
const FeaturedProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -2 }}
      className="group relative h-full"
    >
      {/* Animated Gradient Glow Border */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 opacity-20 group-hover:opacity-50 blur-sm transition-all duration-500" />
      
      <div className="relative flex flex-col h-full bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/50 rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-sky-500/40 group-hover:shadow-[0_0_40px_rgba(14,165,233,0.12)] p-4">
        
        {/* FEATURED Badge */}
        <div className="absolute top-3 right-3 z-30">
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-sky-500/20 to-violet-500/20 border border-sky-400/30 text-[10px] font-bold text-sky-300 uppercase tracking-wider shadow-xl backdrop-blur-md">
            <Sparkles size={10} className="text-sky-400" /> Featured
          </span>
        </div>

        {/* Image Slider */}
        <div className="-mx-4 -mt-4 mb-3 rounded-t-2xl overflow-hidden">
          <ProjectSlider images={project.images} variant="major" />
        </div>

        <div className="flex flex-col flex-1">
          <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-zinc-400 text-xs leading-snug mb-3 line-clamp-2">
            {project.problem}
          </p>

          <div className="space-y-1.5 mb-3">
            <div className="flex gap-2 items-start">
              <Zap size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-zinc-300 line-clamp-1"><span className="text-sky-400 font-bold uppercase tracking-tighter mr-1">Approach:</span>{project.approach}</p>
            </div>
            <div className="flex gap-2 items-start">
              <Trophy size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-zinc-300 line-clamp-1"><span className="text-green-400 font-bold uppercase tracking-tighter mr-1">Result:</span>{project.result}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-4 mt-auto">
            {project.tags?.map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-1 rounded-md bg-zinc-800/80 text-zinc-400 border border-zinc-700/50 font-medium">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-auto">
            <a href={project.github} target="_blank" rel="noopener noreferrer" 
               className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-all text-[9.5px] font-bold">
              <Github size={11} /> GitHub
            </a>
            {project.link && project.link !== "#" && (
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                 className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-all text-[9.5px] font-bold">
                <ExternalLink size={11} /> Live Demo
              </a>
            )}
            {project.download && (
              <a href={project.download} target="_blank" rel="noopener noreferrer"
                 className="flex-1 min-w-[80px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-all text-[9.5px] font-bold shadow-lg shadow-sky-500/10">
                📱 APK
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ============================
   HACKATHON PREMIUM CARD
   ============================ */
const HackathonCard = ({ project }) => {
  return (
    <TiltCard isHackathon={true}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ y: -2, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative h-full w-full mx-auto"
      >
        {/* Animated Intense Glow Border */}
        <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-40 group-hover:opacity-100 blur-md transition-all duration-700 animate-pulse" />
        
        <div className="relative flex flex-col h-full bg-zinc-950/90 backdrop-blur-2xl border border-zinc-700/50 rounded-2xl overflow-hidden p-5 shadow-2xl">
          
          {/* HACKATHON MVP Badge */}
          <div className="absolute top-4 right-4 z-30 pointer-events-none">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-fuchsia-600/20 to-cyan-600/20 border border-cyan-400/50 text-[11px] font-black text-cyan-300 uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md">
              <Zap size={12} className="text-fuchsia-400 animate-pulse shrink-0" /> Hackathon MVP
            </span>
          </div>

          {/* Image Slider with Soft Glow */}
          <div className="relative -mx-5 -mt-5 mb-4 rounded-t-2xl overflow-hidden bg-zinc-950">
             <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent z-10 pointer-events-none mix-blend-overlay" />
             <div className="relative z-20">
               <ProjectSlider images={project.images} variant="major" />
             </div>
          </div>

          <div className="flex flex-col flex-1">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>

            <p className="text-zinc-300 text-sm leading-relaxed mb-4 line-clamp-2">
              {project.description || project.problem}
            </p>

            <div className="flex flex-wrap gap-2 mb-5 mt-auto">
              {/* Unique WEB + MOBILE APP Tag */}
              <span className="text-[10px] md:text-[11px] px-3 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-black tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                WEB + MOBILE APP
              </span>
              {project.tags?.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] md:text-[11px] px-2.5 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap items-center gap-2 mt-auto pt-4 border-t border-zinc-800/50">
              <a href={project.github} target="_blank" rel="noopener noreferrer" 
                 className="flex-1 min-w-[100px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700 transition-all text-[10px] md:text-xs font-bold shadow-lg hover:shadow-xl">
                <Github size={13} /> Source Code
              </a>
              {project.link && project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noopener noreferrer"
                   className="flex-1 min-w-[100px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700 transition-all text-[10px] md:text-xs font-bold shadow-lg hover:shadow-xl">
                  <ExternalLink size={13} /> Live Demo
                </a>
              )}
              {project.download && (
                <a href={project.download} target="_blank" rel="noopener noreferrer"
                   className="flex-1 min-w-[100px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sky-500 text-white hover:bg-sky-600 transition-all text-[10px] md:text-xs font-bold shadow-lg shadow-sky-500/20">
                  📱 Download APK
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
};

const ProjectCard = ({ project, variant = 'major' }) => {
  const isMajor = variant === 'major';
  const isMinor = variant === 'minor';
  const isHackathon = variant === 'hackathon';
  const isFeatured = variant === 'featured';

  if (isFeatured) {
    return <FeaturedProjectCard project={project} />;
  }

  if (isHackathon) {
    return <HackathonCard project={project} />;
  }

  return (
    <TiltCard isHackathon={false}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ y: -2 }}
        className={`group flex flex-col h-full bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-2xl overflow-hidden transition-all duration-300 ${
          isMajor ? 'hover:border-sky-500/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.1)] p-5' : 'hover:border-zinc-700 p-4'
        }`}
      >
        <div className={`${isMajor ? '-mx-5 -mt-5' : '-mx-4 -mt-4'} mb-4 rounded-t-2xl overflow-hidden`}>
          <ProjectSlider images={isMinor ? (project.images || [project.image]) : project.images} variant={variant} />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className={`font-bold text-white group-hover:text-sky-400 transition-colors ${isMajor ? 'text-xl' : 'text-base'}`}>
              {project.title}
            </h3>
            {project.badge && (
              <span className="shrink-0 px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20 text-[9px] font-bold text-sky-400 uppercase tracking-tight whitespace-nowrap mt-1">
                {project.badge}
              </span>
            )}
          </div>

          <p className={`text-zinc-400 leading-snug mb-4 line-clamp-2 ${isMinor ? 'text-xs italic' : 'text-sm'}`}>
            {isMinor ? project.description : (isMajor ? project.problem : project.description || project.problem)}
          </p>

          {isMajor && (
            <div className="space-y-2 mb-4">
              <div className="flex gap-2 items-start">
                <Zap size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-zinc-300 line-clamp-1"><span className="text-sky-400 font-bold uppercase tracking-tighter mr-1">Approach:</span>{project.approach}</p>
              </div>
              <div className="flex gap-2 items-start">
                <Trophy size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-zinc-300 line-clamp-1"><span className="text-green-400 font-bold uppercase tracking-tighter mr-1">Result:</span>{project.result}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
            {project.tags?.map((tag) => (
              <span key={tag} className={`rounded-md bg-zinc-800/80 text-zinc-400 border border-zinc-700/50 font-medium ${isMinor ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-1'}`}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-auto">
            <a href={project.github} target="_blank" rel="noopener noreferrer" 
               className="flex-1 min-w-[70px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-all text-[9px] font-bold">
              <Github size={11} /> GitHub
            </a>
            {project.link && project.link !== "#" && (
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                 className="flex-1 min-w-[70px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-all text-[9px] font-bold">
                <ExternalLink size={11} /> Live Demo
              </a>
            )}
            {project.download && (
              <a href={project.download} target="_blank" rel="noopener noreferrer"
                 className="flex-1 min-w-[70px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-all text-[9px] font-bold shadow-lg shadow-sky-500/10">
                📱 APK
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
};

export default ProjectCard;
