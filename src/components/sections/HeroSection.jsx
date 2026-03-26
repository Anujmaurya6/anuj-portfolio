import RotatingGreeting from "../effects/RotatingGreeting";
import { ABOUT_ME } from "../../constants";
import { Download } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="about" className="min-h-[100svh] flex items-center justify-center pt-28 pb-12 px-5 md:px-6">
      <div className="max-w-6xl mx-auto w-full">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-8 text-center md:text-left mt-8 md:mt-0 order-2 md:order-1">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Hi, 👋 I'm{" "}
                <span className="text-sky-400">
                  {ABOUT_ME.name}
                </span>
              </h1>
              <RotatingGreeting />
            </div>
            
            <p className="text-base md:text-lg text-zinc-200 leading-loose max-w-xl">
              {ABOUT_ME.bio}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start items-center w-full max-w-xs mx-auto md:max-w-none md:mx-0">
              <a 
                href="#projects" 
                className="px-8 py-3.5 border-2 border-zinc-700 text-white font-medium rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-sky-500/50"
              >
                View My Work
              </a>
              <a 
                href="#contact" 
                className="px-8 py-3.5 border-2 border-zinc-700 text-white font-medium rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-sky-500/50"
              >
                Get In Touch
              </a>

              {/* 👇 ADDED RESUME BUTTON HERE */}
              <a 
                href="/resume.pdf" 
                download="Anuj_Maurya_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3.5 text-zinc-400 hover:text-white transition-all font-medium hover:scale-105"
              >
                <Download size={20} />
                Download CV
              </a>
              
            </div>
          </div>

          <div className="relative flex-shrink-0 order-1 md:order-2 mb-8 md:mb-0">
            {/* Glow Effect */}
            <div className="absolute -inset-6 bg-sky-500 blur-[80px] opacity-20 rounded-full"></div>
            
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-zinc-800 shadow-[0_0_40px_rgba(14,165,233,0.15)] hover:border-sky-500 transition-all duration-700 hover:scale-105 mx-auto">
              <img 
                src="/project-images/Profilephoto.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;