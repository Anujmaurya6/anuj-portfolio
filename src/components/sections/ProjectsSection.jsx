import { motion } from "framer-motion";
import ProjectCard from "../ui/ProjectCard";
import { PROJECTS } from "../../constants";
import { Briefcase, FlaskConical, Rocket, SquareTerminal } from "lucide-react";

const SectionHeader = ({ title, count, desc, icon: Icon, color }) => (
  <div className="mb-8">
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2 rounded-xl bg-${color}-500/10 border border-${color}-500/20 shadow-lg shadow-${color}-500/5`}>
        <Icon className={`text-${color}-400`} size={20} />
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
        {title} <span className="text-zinc-500 font-medium text-lg">({count})</span>
      </h2>
    </div>
    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-2xl">
      {desc}
    </p>
  </div>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative bg-zinc-950 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative">
        
        {/* Page Header - More Compact */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/5 border border-sky-500/10 mb-4"
          >
            <SquareTerminal size={14} className="text-sky-500" />
            <span className="text-sky-500 font-bold uppercase text-[10px] tracking-widest">Showcase</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white mb-4"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600">Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto line-clamp-2"
          >
            A strategic selection of projects demonstrating technical depth, architectural consistency, and rapid execution.
          </motion.p>
        </div>

        {/* Major Projects - Larger Cards */}
        {PROJECTS.major?.length > 0 && (
          <div className="mb-20">
            <SectionHeader
              title="Major Projects"
              count={PROJECTS.major.length}
              desc="Production-grade applications built with scalability, backend architecture, and real-world problem solving."
              icon={Briefcase}
              color="sky"
            />
            
            {/* Featured Projects (Full Width) */}
            <div className="grid grid-cols-1 gap-8 mb-8 relative z-10">
              {PROJECTS.major.filter(p => p.isFeatured).map((project) => (
                <ProjectCard key={project.title} project={project} variant="featured" />
              ))}
            </div>

            {/* Standard Major Projects (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              {PROJECTS.major.filter(p => !p.isFeatured).map((project) => (
                <ProjectCard key={project.title} project={project} variant="major" />
              ))}
            </div>
          </div>
        )}

        {/* Minor Projects - Compact Cards */}
        {PROJECTS.minor?.length > 0 && (
          <div className="mb-20">
            <SectionHeader
              title="Minor Projects"
              count={PROJECTS.minor.length}
              desc="Concept-driven builds focused on learning, experimentation, and strengthening fundamentals."
              icon={FlaskConical}
              color="orange"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 relative z-10">
              {PROJECTS.minor.map((project) => (
                <ProjectCard key={project.title} project={project} variant="minor" />
              ))}
            </div>
          </div>
        )}

        {/* Hackathons & MVPs - Hero Highlight */}
        {PROJECTS.hackathons?.length > 0 && (
          <div className="mb-10 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
            <SectionHeader
              title="Hackathon & Rapid MVPs"
              count={PROJECTS.hackathons.length}
              desc="Projects built under tight deadlines, including rapid MVPs using no-code tools, focused on problem-solving, quick execution, and deployment."
              icon={Rocket}
              color="cyan"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              {PROJECTS.hackathons.map((project) => (
                <ProjectCard key={project.title} project={project} variant="hackathon" />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectsSection;