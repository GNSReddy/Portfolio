import { motion } from "framer-motion";
import { Trophy, Code2, Users, ExternalLink } from "lucide-react";
import achievementLeetcode from "@/assets/achievement-leetcode.png";
import achievementHackathon from "@/assets/achievement-hackathon.png";

const achievements = [
  {
    icon: Code2,
    title: "50+ LeetCode Problems Solved",
    desc: "Demonstrating strong problem solving and algorithmic thinking across various difficulty levels.",
    link: null,
    image: achievementLeetcode,
  },
  {
    icon: Users,
    title: "Binary Blitz Hackathon – Participant",
    desc: "Participated in the Binary Blitz hackathon focused on web development, collaborating as a team under time constraints to build solutions and earned a participation certificate.",
    link: "https://drive.google.com/file/d/1vHkeMCEfs28Np5jZRmdTR4XhLPiH8TWf/view?usp=sharing",
    image: achievementHackathon,
  },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const AchievementsSection = () => (
  <section id="achievements" className="section-container">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.12 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">Coding and Hackathon Participation</motion.h2>
      <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-10 mx-auto" />

      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {achievements.map(a => (
          <motion.div key={a.title} variants={fadeUp} className="glass-card rounded-xl overflow-hidden hover:border-primary/20 transition-colors group text-center">
            <img src={a.image} alt={a.title} className="w-full h-48 object-cover" loading="lazy" decoding="async" />
            <div className="p-6">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors mx-auto">
                <a.icon size={24} className="text-accent" />
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Trophy size={16} className="text-primary" />
                <h3 className="font-semibold text-foreground">{a.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              {a.link && (
                <a
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-link hover:underline mt-3"
                >
                  <ExternalLink size={14} /> View Certificate
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default AchievementsSection;
