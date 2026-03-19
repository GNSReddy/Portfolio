import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";
import { toast } from "sonner";

const contacts = [
  { icon: Mail, label: "Email", value: "gandranagasrinivasareddy@gmail.com", href: "mailto:gandranagasrinivasareddy@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 7285962319", href: "tel:+917285962319" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/gnsr", href: "https://www.linkedin.com/in/gnsr/" },
  { icon: Github, label: "GitHub", value: "github.com/GNSReddy", href: "https://github.com/GNSReddy" },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    const mailtoLink = `mailto:gandranagasrinivasareddy@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.open(mailtoLink, "_blank");
    toast.success("Opening email client...");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.1 }} className="text-center">
        <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">Contact</motion.h2>
        <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-10 mx-auto" />

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          {/* Contact cards */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4 h-full">
            {contacts.map(c => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-6 flex items-center gap-5 hover:border-primary/30 transition-all hover:translate-x-1 group flex-1 bg-white/5"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <c.icon size={22} className="text-primary" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{c.label}</p>
                  <p className="text-sm md:text-base text-blue-400 hover:underline font-semibold truncate">{c.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Contact form - below the links */}
          <motion.form variants={fadeUp} onSubmit={handleSubmit} className="glass-card rounded-xl p-8 flex flex-col h-full bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            
            <div className="text-left mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">Let's Connect</h3>
              <p className="text-sm text-muted-foreground">Fill out the form below and I'll get back to you soon.</p>
            </div>
            
            <div className="space-y-4 flex-1 flex flex-col">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="w-full px-5 py-3.5 rounded-lg bg-black/20 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all shadow-inner"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="w-full px-5 py-3.5 rounded-lg bg-black/20 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all shadow-inner"
              />
              <textarea
                placeholder="Your Message"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                className="w-full px-5 py-3.5 rounded-lg bg-black/20 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none flex-1 min-h-[120px] shadow-inner transition-all"
              />
            </div>
            
            <button type="submit" className="w-full mt-6 px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              <Send size={18} /> Send Message
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
