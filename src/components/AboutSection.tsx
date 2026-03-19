import { motion } from "framer-motion";
import { Lightbulb, Code2, BookOpen } from "lucide-react";

const traits = [
  { icon: Lightbulb, label: "Problem Solving" },
  { icon: Code2, label: "Coding" },
  { icon: BookOpen, label: "Continuous Learning" },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const AboutSection = () => (
  <section id="about" className="section-container">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.15 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">About Me</motion.h2>
      <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-8 mx-auto" />

      <motion.p variants={fadeUp} className="text-white max-w-2xl mx-auto mb-6 leading-relaxed">
        I am currently pursuing a Bachelor of Technology in Computer Science and Engineering at Lovely Professional University. I have hands-on experience working on web applications, backend systems, and data science projects using technologies like Python, Flask, MySQL, and various data science libraries. My academic journey has strengthened my understanding of core computer science concepts including data structures, algorithms, operating systems, and cloud computing.
      </motion.p>
      <motion.p variants={fadeUp} className="text-white max-w-2xl mx-auto mb-10 leading-relaxed">
        My interests include Python development, data analytics, cloud computing, and building scalable software solutions. I am passionate about learning new technologies, contributing to collaborative projects, and applying my skills to solve real-world problems. I have earned certifications in cloud computing, web design, and data platforms, and I am always eager to take on new challenges and grow as a developer.
      </motion.p>

      {/* Traits */}
      <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
        {traits.map(t => (
          <div key={t.label} className="glass-card rounded-xl px-6 py-4 flex items-center gap-3 border border-[#38bdf8]/30 shadow-[0_0_15px_rgba(56,189,248,0.15)] hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] hover:-translate-y-1 transition-all">
            <t.icon size={24} className="text-[#38bdf8]" />
            <span className="text-sm font-bold text-[#38bdf8] uppercase tracking-wide">{t.label}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default AboutSection;
