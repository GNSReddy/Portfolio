import { motion } from "framer-motion";
import { Calendar, BookOpen, ExternalLink, Eye, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import trainingDashboard from "@/assets/training-dashboard.png";
import trainingPython from "@/assets/training-python.png";

const slideInLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } };
const slideInRight = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } };
const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };

const TrainingSection = () => (
  <section id="training" className="section-container relative z-10">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.15 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-4xl font-black mb-2 gradient-text inline-block">Training</motion.h2>
      <motion.div variants={slideInRight} className="w-20 h-1.5 rounded-full bg-primary mb-12 mx-auto" />

      <motion.div variants={slideInLeft} className="glass-card rounded-2xl overflow-hidden max-w-4xl mx-auto text-center relative z-20 hover:border-primary/30 transition-all group pointer-events-auto">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115]/60 via-transparent to-transparent z-10" />
          <img src={trainingDashboard} alt="Power BI Dashboard" className="w-full h-[280px] object-cover opacity-90 relative z-0" loading="lazy" decoding="async" />
        </div>
        
        <div className="p-8 md:p-10 relative z-20 -mt-16 flex flex-col items-center bg-transparent backdrop-blur-md">
           <div className="inline-flex items-center justify-center gap-3 mb-4 mt-6">
              <div className="p-2.5 rounded-xl bg-[#064e3b]/40 text-[#34d399] shadow-lg">
                <BookOpen size={24} />
              </div>
              <h3 className="font-bold text-white text-xl md:text-2xl tracking-wide">From Data to Decisions: A Hands-On Approach to Data Science</h3>
           </div>
           
           <p className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-8 font-mono-code font-medium tracking-widest">
             <Calendar size={16} /> Jun 2025 – Jul 2025 • Summer Training
           </p>

           <p className="text-white/90 leading-relaxed text-sm md:text-[15px] max-w-3xl mx-auto mb-10 text-center relative z-10">
             An intensive hands-on training focused on end-to-end data science workflows including data cleaning, visualization, analysis, and predictive modeling using real datasets. Gained practical experience working with MySQL, Excel, Power BI, and Python libraries to perform EDA, feature engineering, and model building.
           </p>

           <div className="mb-8 w-full">
             <p className="text-white font-semibold mb-4 text-sm md:text-base tracking-wide">Content covered:</p>
             <div className="flex flex-wrap justify-center gap-3">
               {["Data Cleaning", "Exploratory Data Analysis", "Data Visualization", "Predictive Modeling"].map(concept => (
                 <span key={concept} className="px-4 py-1.5 rounded-full bg-[#064e3b]/60 text-[#34d399] tracking-wide text-xs font-medium border border-[#064e3b]">{concept}</span>
               ))}
             </div>
           </div>

           <div className="mb-10 w-full">
             <p className="text-white font-semibold mb-4 text-sm md:text-base tracking-wide">Tools used:</p>
             <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto">
               {["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn", "MySQL", "Excel", "Power BI"].map(tool => (
                 <span key={tool} className="px-3 py-1 text-xs rounded-full bg-[#14b8a6]/20 border border-[#14b8a6]/40 text-[#38bdf8] font-mono-code shadow-[0_0_10px_rgba(20,184,166,0.2)]">{tool}</span>
               ))}
             </div>
           </div>

           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-2 w-full mt-auto relative z-20">
              <a href="https://github.com/GNSReddy/Data-Science-Project" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#c084fc] hover:text-[#d8b4fe] transition-colors font-medium text-sm cursor-pointer relative z-[30]">
                <ExternalLink size={16} /> View on GitHub
              </a>
              <a href="https://drive.google.com/file/d/1KBA5tYp2Colj02TnRxtDJZWiXr9hHKz6/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors font-medium text-sm cursor-pointer relative z-[30]">
                <ExternalLink size={16} /> View Certificate
              </a>
              
              <Dialog>
                <DialogTrigger className="inline-flex items-center gap-2 font-medium text-sm sm:ml-2 sm:border-l sm:border-white/20 sm:pl-6 text-[#38bdf8] hover:text-[#7dd3fc] transition-colors cursor-pointer relative z-[30]">
                  <Eye size={16} /> View Details
                </DialogTrigger>
                
                <DialogContent className="sm:max-w-3xl w-[95vw] max-h-[85vh] overflow-y-auto bg-[#0a0514]/90 backdrop-blur-2xl border border-[#8b5cf6]/40 p-8 rounded-2xl custom-scrollbar shadow-[0_0_50px_-10px_rgba(139,92,246,0.3)] z-[100]">
                  <div className="text-left space-y-8">
                    
                    <div className="border-b border-[#8b5cf6]/20 pb-5">
                      <h2 className="text-3xl font-black text-white mb-2">Data Science Summer Training</h2>
                      <p className="text-[#8b5cf6] font-mono-code">From Data to Decisions</p>
                    </div>

                    <div className="space-y-6 text-white/95">
                      <div className="glass-card bg-[#8b5cf6]/5 border-[#8b5cf6]/20 p-5 rounded-xl">
                        <h4 className="text-[#8b5cf6] font-bold text-lg mb-2 flex items-center gap-2">Overview</h4>
                        <p className="leading-relaxed text-sm md:text-base text-white">A hands-on training program focused on end-to-end data science workflows, covering data analysis, visualization, and predictive modeling using real-world datasets.</p>
                      </div>

                      <div className="glass-card bg-[#14b8a6]/5 border-[#14b8a6]/20 p-5 rounded-xl">
                        <h4 className="text-[#14b8a6] font-bold text-lg mb-3 flex items-center gap-2">What I Learned</h4>
                        <ul className="space-y-2 text-sm md:text-base">
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Data cleaning and preprocessing techniques for handling real datasets</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Exploratory Data Analysis (EDA) to identify patterns and insights</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Data visualization using charts and graphs for better understanding</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Feature engineering and basics of machine learning models</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Use of tools like Python (NumPy, Pandas, Matplotlib, Seaborn), MySQL, Excel, and Power BI</span></li>
                        </ul>
                      </div>

                      <div className="glass-card bg-[#3b82f6]/5 border-[#3b82f6]/20 p-5 rounded-xl">
                        <h4 className="text-[#3b82f6] font-bold text-lg mb-3 flex items-center gap-2">What I Did</h4>
                        <ul className="space-y-2 text-sm md:text-base">
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Worked on a real-world dataset (Excel/CSV format)</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Performed data preprocessing, cleaning, and transformation</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Conducted EDA to analyze trends and relationships in data</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Built a predictive analysis model using Python libraries</span></li>
                          <li className="flex gap-3 leading-relaxed w-full min-w-0 break-words"><span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span> <span className="flex-1 text-white">Designed an interactive Power BI dashboard to visualize key insights</span></li>
                        </ul>
                      </div>

                      <div className="glass-card bg-white/5 border-white/10 p-5 rounded-xl">
                        <h4 className="text-white font-bold text-lg mb-2 flex items-center gap-2">Outcome</h4>
                        <p className="leading-relaxed text-sm md:text-base text-white">Successfully completed the training by developing a complete data science project that integrates data analysis, visualization, and predictive modeling, and earned a certificate demonstrating practical knowledge in data science.</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
           </div>
        </div>
      </motion.div>
    </motion.div>
  </section>
);

export default TrainingSection;
