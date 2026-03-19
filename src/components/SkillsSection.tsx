import { motion } from "framer-motion";
import { Code2, Globe, Wrench, Users, Terminal, Database, LayoutTemplate, MonitorPlay, BarChart4, GitBranch, Box, Brain, Crown, RefreshCw, Lightbulb, AppWindow } from "lucide-react";

const categories = [
  {
    icon: Code2, title: "Programming Languages",
    skills: [
      { name: "Python", level: 70, skillIcon: Terminal, tooltip: "Used in: MyBookingSpot, ATM System, Data Science, Garden Planner, File System" },
      { name: "SQL", level: 75, skillIcon: Database, tooltip: "Used in: MyBookingSpot (MySQL), File System (SQLite)\nLearned: From Data to Decisions training" }
    ],
  },
  {
    icon: Globe, title: "Web Technologies",
    skills: [
      { name: "HTML", level: 80, skillIcon: LayoutTemplate, tooltip: "Used in: MyBookingSpot, ATM System, Restaurant Showcase\nLearned: HTML, CSS, and Javascript for Web Developers (Coursera)" },
      { name: "CSS", level: 75, skillIcon: LayoutTemplate, tooltip: "Used in: MyBookingSpot, ATM System, Restaurant Showcase\nLearned: HTML, CSS, and Javascript for Web Developers (Coursera)" },
      { name: "Flask", level: 70, skillIcon: MonitorPlay, tooltip: "Used in: MyBookingSpot, ATM Management System" }
    ],
  },
  {
    icon: Wrench, title: "Tools & Platforms",
    skills: [
      { name: "Excel", level: 90, skillIcon: BarChart4, tooltip: "Used in: Data Science Project dataset preparations\nLearned: From Data to Decisions training" },
      { name: "Power BI", level: 90, skillIcon: BarChart4, tooltip: "Used in: Data Science Project\nLearned: From Data to Decisions training" },
      { name: "Git", level: 75, skillIcon: GitBranch, tooltip: "Used across all projects\nLearned via: Intro to Git and GitHub (Google)" },
      { name: "Maven", level: 60, skillIcon: Box, tooltip: "Used in: QuickBus Ticket Management" }
    ],
  },
  {
    icon: Users, title: "Soft Skills",
    skills: [
      { name: "Analytical Thinking", level: 90, skillIcon: Brain, tooltip: "Applied in: Data Science, Algorithm Optimization" },
      { name: "Leadership", level: 80, skillIcon: Crown, tooltip: "Applied in: Hackathons, Team Collaborations" },
      { name: "Adaptability", level: 85, skillIcon: RefreshCw, tooltip: "Applied in: Rapidly learning new APIs and Tools" },
      { name: "Problem Solving", level: 90, skillIcon: Lightbulb, tooltip: "Proven by: 50+ LeetCode problems solved" }
    ],
  },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const SkillsSection = () => (
  <section id="skills" className="section-container">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} transition={{ staggerChildren: 0.1 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">Skills</motion.h2>
      <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-12 mx-auto" />

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {categories.map(cat => (
          <motion.div key={cat.title} variants={fadeUp} className="glass-card rounded-xl p-6 md:p-8 hover:border-primary/20 transition-colors text-left">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                <cat.icon size={24} className="text-[#14b8a6]" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">{cat.title}</h3>
            </div>
            
            <div className="space-y-6">
              {cat.skills.map(s => (
                <div key={s.name} className="relative group/skill cursor-help">
                  <div className="flex justify-between items-center text-sm mb-2">
                    <div className="flex items-center gap-3">
                      <s.skillIcon size={16} className={cat.title === "Soft Skills" ? "text-[#8b5cf6]" : "text-[#14b8a6]"} />
                      <span className="text-white/95 font-medium">{s.name}</span>
                    </div>
                    <span className="text-white/80 font-mono-code text-xs">{s.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#1e222b] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#8b5cf6]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                    />
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-0 mb-2 w-max max-w-xs p-3 bg-[#1e222b] border border-white/10 shadow-2xl rounded-lg opacity-0 invisible group-hover/skill:opacity-100 group-hover/skill:visible transition-all z-50 pointer-events-none">
                    <div className="text-xs text-white/95 whitespace-pre-wrap leading-relaxed">{s.tooltip}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default SkillsSection;
