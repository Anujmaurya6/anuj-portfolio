import { useState, lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/ui/Navbar";
import IntroScreen from "./components/effects/IntroScreen";
import HeroSection from "./components/sections/HeroSection";
import CustomCursor from "./components/effects/CustomCursor";
import Footer from "./components/ui/Footer";

// Lazy Loaded Sections for Code Splitting & Performance
const SkillsSection = lazy(() => import("./components/sections/SkillsSection"));
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"));
const ContactSection = lazy(() => import("./components/sections/ContactSection"));
const EducationSection = lazy(() => import("./components/sections/EducationSection"));
const TechMarquee = lazy(() => import("./components/ui/TechMarquee"));
const Github = lazy(() => import("./components/sections/Github"));

// Minimal loading fallback for smooth UX
const LoaderFallback = () => (
  <div className="w-full flex items-center justify-center p-12">
    <div className="w-6 h-6 border-2 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30">
      
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroScreen onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {!showIntro && (
        <div className="fade-in-animation">
          <CustomCursor />
          <Navbar />
          
          {/* Hero Section loaded eagerly since it's above the fold */}
          <HeroSection />
          
          {/* All other sections lazy loaded to optimize initial bundle size */}
          <Suspense fallback={<LoaderFallback />}>
            <SkillsSection />
            <ProjectsSection />
            <EducationSection />
            <Github />
            <ContactSection />
            <TechMarquee />
          </Suspense>

          <Footer/>
        </div>
      )}
    </div>
  );
}

export default App;