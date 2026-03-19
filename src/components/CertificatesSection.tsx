import { motion } from "framer-motion";
import { Award, Cloud, Globe, ExternalLink, Calendar, FileSpreadsheet, Cpu, Wifi, Database } from "lucide-react";
import certForage from "@/assets/cert-forage.png";
import certCoursera from "@/assets/cert-coursera.png";
import certNptel from "@/assets/cert-nptel.png";
import certInfosys from "@/assets/cert-infosys.png";
import certFreecodecamp from "@/assets/cert-freecodecamp.png";
import certOracle from "@/assets/cert-oracle.png";

const certs = [
  {
    icon: Database,
    title: "Oracle Data Platform: Certified Foundations Associate",
    issuer: "Oracle University",
    duration: "Feb 2026 – Mar 2026",
    desc: "Learned foundational concepts of Oracle data platforms including database fundamentals, data management, cloud data services, and core principles of modern data infrastructure.",
    link: "https://drive.google.com/file/d/19FYixu-nF5P42Eg_1enmqzGp9NdmLHtj/view?usp=sharing",
    image: certOracle,
  },
  {
    icon: Globe,
    title: "Legacy Responsive Web Design (v8)",
    issuer: "freeCodeCamp",
    duration: "Oct 2023 – Nov 2023",
    desc: "Completed a comprehensive certification covering responsive web design principles including HTML, CSS, visual design, accessibility, and responsive layout techniques through hands-on coding challenges.",
    link: "https://www.freecodecamp.org/certification/gandranagasrinivasareddy/responsive-web-design",
    image: certFreecodecamp,
  },
  {
    icon: Cpu,
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    issuer: "Infosys Springboard",
    duration: "Jul 2025 – Aug 2025",
    desc: "Studied theoretical computer science concepts including formal languages, automata models, and computational theory principles.",
    link: "https://drive.google.com/file/d/1fkwWwfqUxjU5n0QedFPypqlOp1IsL3-i/view?usp=sharing",
    image: certInfosys,
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    issuer: "NPTEL",
    duration: "Jan 2025 – Apr 2025",
    desc: "Completed a 12-week course on cloud computing fundamentals covering virtualization, cloud architectures, service models (IaaS, PaaS, SaaS), and cloud deployment strategies from IIT Kharagpur.",
    link: "https://drive.google.com/file/d/1tLsS1PrIWxzgm01KpRZWMq9D4PC1M8vS/view?usp=sharing",
    image: certNptel,
  },
  {
    icon: Wifi,
    title: "Computer Communications Specialization",
    issuer: "Coursera",
    duration: "Aug 2024 – Nov 2024",
    desc: "Covered key networking concepts such as network architecture, TCP/IP protocols, packet switching networks, LAN technologies, and communication algorithms.",
    link: "https://drive.google.com/file/d/1tHUm2vHalbkPBgsFalr8PsmFvHVIIMhi/view?usp=sharing",
    image: certCoursera,
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Skills Job Simulation",
    issuer: "Forage",
    duration: "Sep 2023 – Oct 2023",
    desc: "Learned practical Excel techniques including keyboard shortcuts, conditional formatting, VBA macros, and data visualization for business analytics.",
    link: "https://drive.google.com/file/d/1c35ZwyD3OMtpNmGKBtR9_IqIvWtyaWNo/view?usp=sharing",
    image: certForage,
  },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const CertificatesSection = () => (
  <section id="certificates" className="section-container">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} transition={{ staggerChildren: 0.12 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">Certificates</motion.h2>
      <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-10 mx-auto" />

      <div className="grid md:grid-cols-3 gap-6">
        {certs.map(c => (
          <motion.div key={c.title} variants={fadeUp} className="group perspective-1000 h-[380px] w-full relative z-10 cursor-pointer">
            {/* The Ultimate Hover Catcher: Flat 2D box sitting behind the card ensuring Webkit/BlinkColor doesn't drop hover during 3D projections */}
            <div className="absolute inset-0 z-0 bg-white/0 rounded-xl" />
            
            {/* 3D context has pointer-events-none so it doesn't cause recursive hover glitch recalculations! */}
            <div className="relative w-full h-full preserve-3d transition-transform duration-[800ms] group-hover:rotate-y-180 pointer-events-none z-10">
              
              {/* Front Face: totally non-interactive visually */}
              <div className="absolute inset-0 backface-hidden glass-card overflow-hidden flex flex-col justify-between p-6 shadow-2xl transition-colors group-hover:border-primary/20 pointer-events-none">
                <div className="flex-1 w-full flex items-center justify-center">
                  <img src={c.image} alt={c.title} className="max-h-full max-w-full object-contain rounded-lg shadow-lg border border-white/5" loading="lazy" decoding="async" />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="font-semibold text-white mb-1 text-sm leading-tight line-clamp-2">{c.title}</h3>
                  <p className="text-xs text-white/80">{c.issuer}</p>
                </div>
              </div>

              {/* Back Face: purely visual EXCEPT for the link itself! */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 glass-card bg-accent/5 p-6 flex flex-col items-center justify-center text-center shadow-[0_0_40px_-5px_rgba(139,92,246,0.3)] border-[#8b5cf6]/40 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#9333ea] to-[#c026d3] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(147,51,234,0.5)]">
                  <c.icon size={24} className="text-white" />
                </div>
                <h3 className="font-semibold text-white mb-2 text-base leading-tight">{c.title}</h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Calendar size={12} className="text-[#a5b4fc]" />
                  <span className="text-xs font-mono-code text-[#a5b4fc]">{c.duration}</span>
                </div>
                
                {c.desc && (
                  <p className="text-sm text-white/95 leading-relaxed mb-6 block w-full">{c.desc}</p>
                )}
                
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-sm px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all border border-blue-400/50 hover:scale-110 relative z-50 pointer-events-auto cursor-pointer shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                  >
                    <ExternalLink size={16} /> View Certificate
                  </a>
                )}
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default CertificatesSection;
