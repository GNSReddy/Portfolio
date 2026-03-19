import { motion } from "framer-motion";
import { ArrowDown, FolderOpen, Download, Mail, Sparkles, Code2, Database, Brain, Terminal } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import profilePic from "@/assets/profile-pic.jpeg";

const HeroSection = () => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      {/* Abstract Floating Icons Background */}
      <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[10%] text-[#9333ea]/20 blur-[1px]">
        <Code2 size={120} />
      </motion.div>
      <motion.div animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-[20%] right-[15%] text-[#c026d3]/20 blur-[1px]">
        <Database size={100} />
      </motion.div>
      <motion.div animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-[30%] right-[10%] text-[#9333ea]/15 blur-[2px]">
        <Brain size={80} />
      </motion.div>
      <motion.div animate={{ y: [0, 25, 0], rotate: [0, -5, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }} className="absolute bottom-[25%] left-[20%] text-[#c026d3]/15 blur-[2px]">
        <Terminal size={90} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col items-center"
      >
        <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-16 md:gap-8">
          {/* Left Side: Text Details */}
          <div className="text-center md:text-left flex-1 max-w-2xl">
            <div className="border border-[#9333ea]/50 bg-[#9333ea]/10 text-[#d8b4fe] rounded-full px-4 py-1.5 inline-flex items-center gap-2 text-xs md:text-sm font-mono-code mb-8 shadow-[0_0_15px_rgba(147,51,234,0.3)]">
              <Sparkles size={16} /> Hello World, I'm
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-3 leading-tight tracking-tight text-left flex flex-col gap-1 w-full overflow-hidden">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400 block pb-1">Naga Srinivasa Reddy</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c026d3] to-[#9333ea] block text-center mt-2 pb-2">Gandra</span>
            </h1>
            
            <div className="h-12 sm:h-auto mb-6 flex items-center justify-center md:justify-start">
              <TypeAnimation
                sequence={[
                  'Computer Science Student',
                  2000,
                  'Python Developer',
                  2000,
                  'Data Science Enthusiast',
                  2000,
                  'Problem Solver',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                className="font-mono-code text-base sm:text-xl text-[#d8b4fe] font-medium tracking-wide"
                repeat={Infinity}
              />
            </div>
            
            <p className="text-sm sm:text-base text-gray-200 mb-10 leading-relaxed font-light drop-shadow-md">
              Building practical software solutions and solving real-world problems.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button onClick={() => scrollTo("projects")} className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#9333ea] to-[#c026d3] text-white font-semibold hover:shadow-[0_0_20px_rgba(192,38,211,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-transparent">
                <FolderOpen size={18} /> View Projects
              </button>
              <a href="#resume" className="px-6 py-3 rounded-lg border border-[#c026d3]/60 text-[#e879f9] font-semibold hover:bg-[#c026d3]/10 hover:shadow-[0_0_15px_rgba(192,38,211,0.3)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
                <Download size={18} /> Download Resume
              </a>
              <button onClick={() => scrollTo("contact")} className="px-6 py-3 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
                <Mail size={18} /> Contact Me
              </button>
            </div>
          </div>

          {/* Right Side: Profile Photo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 100 }}
            className="w-[220px] h-[220px] md:w-[320px] md:h-[320px] rounded-full p-[4px] bg-gradient-to-br from-[#c026d3] via-[#9333ea] to-transparent flex-shrink-0 shadow-[0_0_60px_-15px_rgba(192,38,211,0.5)] relative group"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-[#0f1115] border-[6px] border-[#0f1115] transition-transform duration-500 group-hover:scale-[0.98]">
              <img src={profilePic} alt="Naga Srinivasa Reddy Gandra" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" fetchPriority="high" decoding="async" />
            </div>
            
            {/* Soft inner glow */}
            <div className="absolute inset-0 rounded-full shadow-inner pointer-events-none" />
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="mt-20 md:mt-32 cursor-pointer text-gray-500 hover:text-[#c026d3] transition-colors"
          onClick={() => scrollTo("about")}
        >
          <ArrowDown className="mx-auto" size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
