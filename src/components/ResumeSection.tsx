import { motion } from "framer-motion";
import { Download, Eye, Code2, Folder, Award, Phone, Mail, Linkedin, Github, Target, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import resumePreview from "@/assets/resume-preview.png";

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };

const resumeDownloadUrl = "/General_CV_GNSR.pdf";

const ResumeSection = () => (
  <section id="resume" className="section-container relative z-10">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.15 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-4xl font-black mb-2 gradient-text inline-block">Resume</motion.h2>
      <motion.div variants={fadeUp} className="w-20 h-1.5 rounded-full bg-primary mb-12 mx-auto" />

      <motion.div variants={fadeUp} className="relative mx-auto max-w-sm md:max-w-md">
        <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 blur-3xl -z-10 rounded-[3rem]" />
        
        <div className="glass-card p-4 rounded-2xl border border-white/10 relative backdrop-blur-xl shrink-0 group shadow-2xl z-20 hover:z-[999] transition-all">
          <div className="relative bg-[#0f1115] border border-white/5 rounded-xl shadow-inner group/img cursor-crosshair hover:z-[999]">
            <img src={resumePreview} alt="Resume Preview" style={{ imageRendering: 'high-quality' }} className="w-full h-auto object-cover opacity-80 group-hover/img:opacity-100 transition-all duration-700 transform group-hover/img:scale-[1.25] origin-bottom rounded-xl group-hover/img:shadow-[0_0_80px_rgba(59,130,246,0.6)] relative z-[100]" loading="lazy" />
          </div>
          
          <div className="mt-6 flex flex-col items-center relative z-10 px-2 pb-2">
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
              <Dialog>
                <DialogTrigger className="flex-1 py-3 rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-lg shadow-[#3b82f6]/20">
                  <Eye size={18} /> View Resume
                </DialogTrigger>
                <DialogContent className="sm:max-w-4xl w-[95vw] h-[85vh] overflow-y-auto bg-[#1b2230]/95 backdrop-blur-2xl border border-white/10 p-0 rounded-2xl custom-scrollbar shadow-2xl">
                  
                  <div className="p-8 md:p-12 text-left text-white/90">
                    <div className="text-center mb-10 pb-6 border-b border-white/10">
                      <h1 className="text-3xl md:text-[2.5rem] font-bold text-white mb-3">Naga Srinivasa Reddy Gandra</h1>
                      <p className="text-white/80 font-medium text-sm md:text-base mb-5">Computer Science Student | Python Developer | Data Science Enthusiast</p>
                      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-[#3b82f6]">
                        <a href="https://linkedin.com/in/gnsr" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:underline"><Linkedin size={14} /> linkedin.com/in/gnsr</a>
                        <a href="https://github.com/GNSReddy" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:underline"><Github size={14} /> github.com/GNSReddy</a>
                        <a href="mailto:gandranagasrinivasareddy@gmail.com" className="flex items-center gap-1.5 hover:underline"><Mail size={14} /> gandranagasrinivasareddy@gmail.com</a>
                        <span className="flex items-center gap-1.5 text-white/80"><Phone size={14} /> +91-7285962319</span>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-4 uppercase tracking-wider">
                          <Code2 size={20} className="text-[#3b82f6]" /> TECHNICAL SKILLS
                        </h2>
                        <div className="grid md:grid-cols-2 gap-y-3 gap-x-8 text-sm md:text-base">
                          <p><strong className="text-white">Languages:</strong> Python, SQL</p>
                          <p><strong className="text-white">Web Technologies:</strong> HTML, CSS, Flask</p>
                          <p><strong className="text-white">Tools/Platforms:</strong> Excel, Power BI, Git, Maven</p>
                          <p><strong className="text-white">Soft Skills:</strong> Analytical Thinking, Leadership, Adaptability</p>
                        </div>
                      </section>

                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-6 uppercase tracking-wider">
                          <Folder size={20} className="text-[#3b82f6]" /> PROJECTS
                        </h2>
                        <div className="space-y-6">
                          <div className="bg-[#1a202c]/50 p-5 rounded-lg border border-white/5">
                            <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                              <h3 className="font-bold text-base text-white">MyBookingSpot – Travel Booking Platform</h3>
                              <span className="text-sm text-[#3b82f6] font-mono-code">Feb’26 – Mar’26</span>
                            </div>
                            <ul className="list-disc list-inside space-y-1.5 mt-3 text-sm text-white/80 marker:text-white/60">
                              <li>Designed a web-based travel booking platform enabling users to search and reserve bus, train, flight tickets, and hotel rooms through an interactive interface with route selection, seat booking, and travel date validation</li>
                              <li>Implemented backend functionality using Flask routes, session management, and MySQL queries to support user authentication, route filtering, seat allocation, hotel booking, booking history, and cancellation features</li>
                              <li>Delivered a complete reservation system featuring seat-level booking, price filtering, sorting options, passenger-based fare calculation, and OTP-based authentication to simulate real-world travel booking workflows</li>
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {['Python', 'Flask', 'HTML', 'CSS', 'MySQL'].map(tag => (
                                <span key={tag} className="px-2.5 py-1 rounded bg-[#3b82f6]/10 text-[#3b82f6] text-xs border border-[#3b82f6]/20">{tag}</span>
                              ))}
                            </div>
                          </div>

                          <div className="bg-[#1a202c]/50 p-5 rounded-lg border border-white/5">
                            <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                              <h3 className="font-bold text-base text-white">Web-Based ATM Management System</h3>
                              <span className="text-sm text-[#3b82f6] font-mono-code">Jan’26 – Feb’26</span>
                            </div>
                            <ul className="list-disc list-inside space-y-1.5 mt-3 text-sm text-white/80 marker:text-white/60">
                              <li>Engineered a web-based ATM application to simulate banking operations including secure login, balance inquiry, deposits, withdrawals, fund transfers, PIN updates, and transaction history through a web interface</li>
                              <li>Developed server-side functionality using Flask routes and request handling to manage account validation, transaction processing, balance updates, and session-based user interactions</li>
                              <li>Showcased backend development concepts such as routing, form handling, financial transaction logic, and secure authentication workflows by building a functional ATM simulation with multiple user actions</li>
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {['Python', 'Flask', 'HTML'].map(tag => (
                                <span key={tag} className="px-2.5 py-1 rounded bg-[#3b82f6]/10 text-[#3b82f6] text-xs border border-[#3b82f6]/20">{tag}</span>
                              ))}
                            </div>
                          </div>

                          <div className="bg-[#1a202c]/50 p-5 rounded-lg border border-white/5">
                            <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                              <h3 className="font-bold text-base text-white">QuickBus Ticket Management System (DevOps Project)</h3>
                              <span className="text-sm text-[#3b82f6] font-mono-code">Nov’25 – Dec’25</span>
                            </div>
                            <ul className="list-disc list-inside space-y-1.5 mt-3 text-sm text-white/80 marker:text-white/60">
                              <li>Architected a Maven-based Java application for bus ticket management supporting booking, cancellation, admin control, and ticket summary features, ensuring handling of passenger and travel details within the system</li>
                              <li>Applied DevOps practices including Git branching, version tagging, automated builds, unit testing with JUnit, and JAR packaging to maintain version control, improve collaboration, and reliable software development workflows</li>
                              <li>Established a structured project management, consistent build processes, and reproducible deployments across development environments and Maven lifecycle commands to compile, test, and generate deployable artifacts</li>
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {['Java', 'Maven', 'Git', 'JUnit'].map(tag => (
                                <span key={tag} className="px-2.5 py-1 rounded bg-[#3b82f6]/10 text-[#3b82f6] text-xs border border-[#3b82f6]/20">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>

                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-4 uppercase tracking-wider">
                          <Target size={20} className="text-[#3b82f6]" /> TRAINING
                        </h2>
                        <div className="border-l-2 border-[#3b82f6]/30 pl-4 py-1">
                          <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                            <h3 className="font-bold text-white">Summer Training – From Data to Decisions: A Hands-On Approach to Data Science</h3>
                            <span className="text-sm text-[#3b82f6] font-mono-code">Jun’25 – Jul’25</span>
                          </div>
                          <ul className="list-disc list-inside space-y-1.5 mt-2 text-sm text-white/80 marker:text-white/60">
                            <li>Undertook an intensive hands-on training focused on end-to-end data science workflows including data cleaning, data preprocessing, visualization, statistical analysis, and predictive modelling using real-world datasets</li>
                            <li>Gained practical experience working with MySQL, Excel, Power BI, and Python libraries (NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn) to perform exploratory data analysis, feature engineering, and model building</li>
                            <li>Constructed a complete data science project applying all learned concepts including data preprocessing, visualization, and predictive analysis, and earned a certificate upon successful completion of the training program</li>
                          </ul>
                        </div>
                      </section>

                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-4 uppercase tracking-wider">
                          <Award size={20} className="text-[#3b82f6]" /> CERTIFICATES
                        </h2>
                        <ul className="space-y-3 text-white/80 text-sm md:text-base">
                          <li className="flex gap-2"><span className="text-[#3b82f6]">•</span> Cloud Computing – NPTEL <span className="text-white/60 ml-auto font-mono-code">Apr’25</span></li>
                          <li className="flex gap-2"><span className="text-[#3b82f6]">•</span> Legacy Responsive Web Design (v8) – freeCodeCamp <span className="text-white/60 ml-auto font-mono-code">Nov’23</span></li>
                        </ul>
                      </section>

                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-4 uppercase tracking-wider">
                          <Award size={20} className="text-[#3b82f6]" /> ACHIEVEMENTS
                        </h2>
                        <ul className="space-y-4 text-white/80 text-sm md:text-base">
                          <li>
                            <strong className="text-white block mb-0.5">• Solved 50+ Problems on LeetCode:</strong> 
                            <span className="ml-3 block">Among global participants, demonstrating strong problem-solving skills</span>
                          </li>
                          <li>
                            <strong className="text-white block mb-0.5">• Participated in Binary Blitz Hackathon:</strong> 
                            <span className="ml-3 block">Among student participants, developing a website under time constraints</span>
                          </li>
                        </ul>
                      </section>

                      <section className="glass-card bg-[#242c3d]/40 p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <h2 className="text-lg font-bold text-[#3b82f6] flex items-center gap-2 mb-5 uppercase tracking-wider">
                          <BookOpen size={20} className="text-[#3b82f6]" /> EDUCATION
                        </h2>
                        <div className="space-y-6">
                          <div className="flex justify-between items-start flex-wrap gap-2 text-sm bg-[#1a202c]/30 p-4 rounded-lg">
                            <div>
                              <h3 className="font-bold text-base text-white">Lovely Professional University</h3>
                              <p className="text-[#14b8a6]">Phagwara, Punjab</p>
                              <p className="text-white/90 mt-1">Bachelor of Technology - Computer Science and Engineering; CGPA: 7.12</p>
                            </div>
                            <span className="text-[#3b82f6] font-mono-code">Aug’2023 - Present</span>
                          </div>
                          <div className="flex justify-between items-start flex-wrap gap-2 text-sm bg-[#1a202c]/30 p-4 rounded-lg">
                            <div>
                              <h3 className="font-bold text-base text-white">Sri Srinivasa Gravity Junior College</h3>
                              <p className="text-[#14b8a6]">Kanuru, Vijayawada</p>
                              <p className="text-white/90 mt-1">Intermediate; Percentage: 94.50%</p>
                            </div>
                            <span className="text-[#3b82f6] font-mono-code">Jun’2021 – Mar’2023</span>
                          </div>
                          <div className="flex justify-between items-start flex-wrap gap-2 text-sm bg-[#1a202c]/30 p-4 rounded-lg">
                            <div>
                              <h3 className="font-bold text-base text-white">Geethanjali High School</h3>
                              <p className="text-[#14b8a6]">Reddygudem, NTR</p>
                              <p className="text-white/90 mt-1">Matriculation; Percentage: 99.83%</p>
                            </div>
                            <span className="text-[#3b82f6] font-mono-code">Apr’2020 – Jun’2021</span>
                          </div>
                        </div>
                      </section>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <a href={resumeDownloadUrl} download className="flex-1 py-3 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                <Download size={18} /> Download
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  </section>
);

export default ResumeSection;
