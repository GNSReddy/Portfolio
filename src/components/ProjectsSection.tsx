import { motion } from "framer-motion";
import { ExternalLink, Calendar, Globe, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectMyBookingSpot from "@/assets/project-mybookingspot.jpg";
import projectGardenPlanner from "@/assets/project-gardenplanner.jpg";
import projectFileSystem from "@/assets/project-filesystem.jpg";
import projectQuickBus from "@/assets/project-quickbus.jpg";
import projectAtm from "@/assets/project-atm.jpg";
import projectDataScience from "@/assets/project-datascience.jpg";

const projects = [
  {
    image: projectMyBookingSpot,
    title: "MyBookingSpot – Travel Booking Platform",
    duration: "Feb 2026 – Mar 2026",
    tech: ["Python", "Flask", "HTML", "CSS", "MySQL"],
    desc: "A web-based travel booking platform that allows users to search, compare, and book bus, train, flight tickets, and hotel rooms through a unified interface.",
    detailedDescription: {
      overview: "A web-based travel booking platform that allows users to search, compare, and book bus, train, flight tickets, and hotel rooms through a unified interface.",
      keyFeatures: [
        "User authentication with secure login/signup and session handling",
        "Search functionality with route selection and travel date validation",
        "Seat-level booking system for transport services",
        "Hotel room booking with availability filtering",
        "Price filtering and sorting options for better user experience",
        "Booking history tracking and cancellation functionality",
        "OTP-based verification for secure transactions"
      ],
      implemented: [
        "Built backend using Flask to manage routes, sessions, and request handling",
        "Integrated MySQL database for storing user data, bookings, and transactions",
        "Designed frontend using HTML and CSS for structured UI",
        "Developed logic for seat allocation, pricing, and booking workflows"
      ],
      outcome: "Successfully developed a complete travel booking system that simulates real-world reservation workflows and demonstrates strong skills in full-stack development, database management, and user authentication systems."
    },
    github: "https://github.com/GNSReddy/MyBookingSpot",
    live: null,
  },
  {
    image: projectAtm,
    title: "Web-Based ATM Management System",
    duration: "Jan 2026 – Feb 2026",
    tech: ["Python", "Flask", "HTML"],
    desc: "A web-based application that simulates real ATM banking operations through a browser interface, allowing users to perform financial transactions securely.",
    detailedDescription: {
      overview: "A web-based application that simulates real ATM banking operations through a browser interface, allowing users to perform financial transactions securely.",
      keyFeatures: [
        "Secure login with account validation and limited attempts",
        "Balance inquiry and real-time updates",
        "Deposit and withdrawal with validation rules",
        "Fund transfer between accounts with verification",
        "Transaction history tracking with detailed records",
        "PIN change functionality with validation",
        "Input validation and error handling for secure operations"
      ],
      implemented: [
        "Developed backend logic using Flask routes and request handling",
        "Managed user sessions and account authentication",
        "Implemented transaction processing logic (deposit, withdraw, transfer)",
        "Designed dynamic HTML responses for user interaction",
        "Maintained transaction records and balance updates"
      ],
      outcome: "Built a fully functional ATM simulation system demonstrating backend development, financial transaction handling, routing, and secure authentication workflows."
    },
    github: "https://github.com/GNSReddy/Automated_Teller_Machine",
    live: null,
  },
  {
    image: projectDataScience,
    title: "Data Science Project – Dashboard & Predictive Analysis",
    duration: "Nov 2025 – Dec 2025",
    tech: ["Python", "Pandas", "Scikit-Learn", "Power BI"],
    desc: "A data science project focused on analyzing a CSV dataset to extract insights and build predictive models, supported by an interactive Power BI dashboard.",
    detailedDescription: {
      overview: "A data science project focused on analyzing a CSV dataset to extract insights and build predictive models, supported by an interactive Power BI dashboard.",
      keyFeatures: [
        "Data cleaning and preprocessing",
        "Exploratory Data Analysis (EDA)",
        "Data visualization using graphs and charts",
        "Feature engineering for model improvement",
        "Predictive modeling using machine learning algorithms",
        "Interactive Power BI dashboard for insights visualization"
      ],
      implemented: [
        "Used Python libraries (Pandas, NumPy) for data manipulation",
        "Visualized data using Matplotlib and Seaborn",
        "Built predictive models using Scikit-Learn",
        "Designed Power BI dashboard to present insights clearly",
        "Integrated analysis workflow from raw data to predictions"
      ],
      outcome: "Delivered a complete data-driven solution demonstrating data analysis, visualization, machine learning, and business intelligence skills."
    },
    github: "https://github.com/GNSReddy/Data-Science-Project",
    live: null,
  },
  {
    image: projectQuickBus,
    title: "QuickBus Ticket Management System (DevOps Project)",
    duration: "Nov 2025 – Dec 2025",
    tech: ["Java", "Maven", "Git", "JUnit"],
    desc: "A Java-based bus ticket management system developed using DevOps practices to automate build, testing, and deployment processes.",
    detailedDescription: {
      overview: "A Java-based bus ticket management system developed using DevOps practices to automate build, testing, and deployment processes.",
      keyFeatures: [
        "Ticket booking and cancellation functionality",
        "Admin control for managing system operations",
        "Ticket summary generation and passenger details handling",
        "Structured project management using Maven",
        "Version control using Git with branching strategies",
        "Automated build and testing workflow"
      ],
      implemented: [
        "Developed application using Java with Maven project structure",
        "Applied Git for version control with proper branching and tagging",
        "Integrated JUnit for unit testing",
        "Used Maven lifecycle for compilation, testing, and packaging",
        "Generated deployable JAR files for execution"
      ],
      outcome: "Created a structured and scalable system demonstrating DevOps practices, build automation, version control, and software development lifecycle management."
    },
    github: "https://github.com/GNSReddy/QuickBus-Ticket-Management-System",
    live: null,
  },
  {
    image: projectGardenPlanner,
    title: "Garden Planner – AI Gardening Assistant",
    duration: "Mar 2025 – Apr 2025",
    tech: ["Python", "Streamlit", "Gemini AI", "OpenWeatherMap API"],
    desc: "An AI-powered web application that provides intelligent gardening advice based on user queries, images, and real-time weather conditions.",
    detailedDescription: {
      overview: "An AI-powered web application that provides intelligent gardening advice based on user queries, images, and real-time weather conditions.",
      keyFeatures: [
        "AI chatbot for gardening queries",
        "Image-based plant and pest analysis",
        "Real-time weather integration for location-based advice",
        "Multilingual response support",
        "User authentication system (login/signup)",
        "Chat history and context-aware responses"
      ],
      implemented: [
        "Built application using Streamlit for interactive UI",
        "Integrated Gemini AI API for intelligent responses",
        "Used OpenWeatherMap API for weather-based recommendations",
        "Implemented image analysis functionality",
        "Managed user data and sessions using JSON storage"
      ],
      outcome: "Developed an intelligent assistant demonstrating AI integration, API usage, real-time data processing, and interactive web application development."
    },
    github: "https://github.com/GNSReddy/gardenplanner",
    live: "https://gnsreddy-gardenplanner-app-gkjxxi.streamlit.app/",
  },
  {
    image: projectFileSystem,
    title: "Optimizing File System – Secure File Management",
    duration: "Mar 2025 – Apr 2025",
    tech: ["Python", "Streamlit", "AES-256", "SQLite"],
    desc: "A system that simulates operating system file management concepts such as storage allocation, encryption, and system recovery in a secure environment.",
    detailedDescription: {
      overview: "A system that simulates operating system file management concepts such as storage allocation, encryption, and system recovery in a secure environment.",
      keyFeatures: [
        "Bitmap-based block allocation system",
        "AES-256 encryption for secure file storage",
        "File upload, download, and management",
        "Journaling system for logging operations",
        "Snapshot creation for system recovery",
        "Secure file shredding",
        "OTP-based authentication and role-based access",
        "Performance and storage usage monitoring"
      ],
      implemented: [
        "Used Python and Streamlit for UI and logic",
        "Implemented SQLite for persistent storage",
        "Applied AES encryption using cryptographic libraries",
        "Designed block allocation using bitmap technique",
        "Built logging and recovery mechanisms"
      ],
      outcome: "Created a system demonstrating core operating system concepts, data security, storage management, and system reliability techniques."
    },
    github: "https://github.com/GNSReddy/Optimizing-file-system",
    live: null,
  },
  {
    image: projectRestaurant,
    title: "Restaurant & Heritage Showcase Website",
    duration: "Nov 2023 – Dec 2023",
    tech: ["HTML", "CSS"],
    desc: "A static multi-page website designed to showcase restaurant offerings and cultural heritage locations focusing on structured content presentation and visual appeal.",
    detailedDescription: {
      overview: "A static multi-page website designed to showcase restaurant offerings and cultural heritage locations such as Bidri and Jewel of Nizam, focusing on structured content presentation and visual appeal.",
      keyFeatures: [
        "Multi-page website with separate sections for restaurants and heritage content",
        "Navigation bar for smooth page transitions",
        "Image galleries to display dishes and cultural artifacts",
        "Structured content layout for readability and user engagement",
        "Custom CSS styling for colors, fonts, and layout design",
        "Responsive design for better viewing across different screen sizes"
      ],
      implemented: [
        "Built webpage structure using HTML for organizing content and sections",
        "Designed layouts and styling using CSS including grids, spacing, and visual elements",
        "Created separate pages for different topics (restaurant and heritage content)",
        "Implemented reusable styles and consistent UI design across pages"
      ],
      outcome: "Developed a clean and visually appealing website demonstrating strong understanding of HTML structure, CSS styling, responsive design, and frontend development fundamentals."
    },
    github: "https://github.com/GNSReddy/Restaurants",
    live: "https://gnsreddy.github.io/Restaurants/project.html",
  },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const ProjectsSection = () => (
  <section id="projects" className="section-container relative z-10">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} transition={{ staggerChildren: 0.12 }} className="text-center">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-2 gradient-text inline-block">Projects</motion.h2>
      <motion.div variants={fadeUp} className="w-16 h-1 rounded-full bg-primary mb-10 mx-auto" />

      <div className="grid md:grid-cols-2 gap-6 relative z-20">
        {projects.map(p => (
          <motion.div key={p.title} variants={fadeUp} className="glass-card rounded-xl overflow-hidden hover:border-primary/30 transition-all group text-center relative pointer-events-auto">
            <img src={p.image} alt={p.title} className="w-full h-44 object-cover" loading="lazy" decoding="async" />
            <div className="p-6 flex flex-col items-center">
              <h3 className="font-semibold text-white leading-tight mb-2">{p.title}</h3>
              <p className="flex items-center justify-center gap-2 text-xs text-white/80 font-mono-code mb-3">
                <Calendar size={12} /> {p.duration}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {p.tech.map(t => (
                  <span key={t} className="px-3 py-1 text-xs rounded-full bg-[#14b8a6]/20 border border-[#14b8a6]/40 text-[#38bdf8] font-mono-code shadow-[0_0_10px_rgba(20,184,166,0.2)]">{t}</span>
                ))}
              </div>

              <p className="text-sm text-white/90 mb-6 leading-relaxed relative z-10">
                {p.desc}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-5 mt-auto relative z-20">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#c084fc] hover:text-[#d8b4fe] transition-colors cursor-pointer group/link relative z-[30] font-medium">
                    <ExternalLink size={16} className="group-hover/link:animate-pulse" /> View Git
                  </a>
                )}
                
                <Dialog>
                  <DialogTrigger className="inline-flex items-center gap-2 text-sm font-medium text-[#38bdf8] hover:text-[#7dd3fc] transition-colors cursor-pointer relative z-[30]">
                    <Eye size={16} /> View Details
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-3xl w-[95vw] max-h-[85vh] overflow-y-auto bg-[#0a0514]/90 backdrop-blur-2xl border border-[#8b5cf6]/40 p-8 rounded-2xl custom-scrollbar shadow-[0_0_50px_-10px_rgba(139,92,246,0.3)] z-[100]">
                    <div className="text-left space-y-8">
                      
                      <div className="border-b border-[#8b5cf6]/20 pb-5">
                        <h2 className="text-3xl font-black text-white mb-2">{p.title}</h2>
                        <p className="text-[#8b5cf6] font-mono-code">{p.duration}</p>
                      </div>

                      <div className="space-y-6 text-white/95">
                        <div className="glass-card bg-[#8b5cf6]/5 border-[#8b5cf6]/20 p-5 rounded-xl">
                          <h4 className="text-[#8b5cf6] font-bold text-lg mb-2 flex items-center gap-2">Overview</h4>
                          <p className="leading-relaxed text-sm md:text-base text-white">{p.detailedDescription.overview}</p>
                        </div>

                        <div className="glass-card bg-[#14b8a6]/5 border-[#14b8a6]/20 p-5 rounded-xl">
                          <h4 className="text-[#14b8a6] font-bold text-lg mb-3 flex items-center gap-2">Key Features</h4>
                          <ul className="space-y-2 text-sm md:text-base">
                            {p.detailedDescription.keyFeatures.map((f, i) => (
                              <li key={i} className="flex gap-3 leading-relaxed w-full min-w-0 break-words">
                                <span className="text-[#14b8a6] flex-shrink-0 mt-1">•</span>
                                <span className="flex-1 text-white">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="glass-card bg-[#3b82f6]/5 border-[#3b82f6]/20 p-5 rounded-xl">
                          <h4 className="text-[#3b82f6] font-bold text-lg mb-3 flex items-center gap-2">What I Implemented</h4>
                          <ul className="space-y-2 text-sm md:text-base">
                            {p.detailedDescription.implemented.map((f, i) => (
                              <li key={i} className="flex gap-3 leading-relaxed w-full min-w-0 break-words">
                                <span className="text-[#3b82f6] flex-shrink-0 mt-1">•</span>
                                <span className="flex-1 text-white">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="glass-card bg-white/5 border-white/10 p-5 rounded-xl">
                          <h4 className="text-white font-bold text-lg mb-2 flex items-center gap-2">Outcome</h4>
                          <p className="leading-relaxed text-sm md:text-base text-white">{p.detailedDescription.outcome}</p>
                        </div>
                      </div>

                    </div>
                  </DialogContent>
                </Dialog>

                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#e879f9] hover:text-white transition-colors cursor-pointer relative z-[30]">
                    <Globe size={16} /> Live Demo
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

export default ProjectsSection;
