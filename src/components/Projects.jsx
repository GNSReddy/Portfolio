import React from 'react';
import { Github, ExternalLink, Code2 } from 'lucide-react';

const Projects = () => {
  const projectsData = [
    {
      title: "MyBookingSpot",
      subtitle: "Travel Booking Platform",
      duration: "Dec 2024 - Feb 2025",
      imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800",
      tech: ["Python", "Flask", "HTML", "CSS", "MySQL"],
      description: "A web-based travel booking platform allowing users to search and book bus, train, flight tickets, and hotel rooms through an interactive interface.",
      features: ["Seat selection", "Price filtering", "Booking history", "Secure login and OTP verification"],
      github: "https://github.com/GNSReddy/MyBookingSpot",
      color: "var(--accent-blue)"
    },
    {
      title: "Web-Based ATM Management System",
      duration: "Oct 2024 - Nov 2024",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
      tech: ["Python", "Flask", "HTML"],
      description: "A web application simulating real ATM operations including login authentication, balance checking, deposits, withdrawals, transfers, transaction history, and PIN change functionality.",
      features: ["Authentication", "Transactions", "History tracking"],
      github: "https://github.com/GNSReddy/Automated_Teller_Machine",
      color: "var(--accent-purple)"
    },
    {
      title: "QuickBus Ticket Management",
      subtitle: "DevOps Project",
      duration: "Aug 2024 - Sep 2024",
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800",
      tech: ["Java", "Maven", "Git", "JUnit"],
      description: "A ticket booking system built using Maven and DevOps practices including Git version control, automated builds, unit testing, and artifact generation.",
      features: ["Automated builds", "Unit testing", "Version control"],
      github: "https://github.com/GNSReddy/QuickBus-Ticket-Management-System",
      color: "var(--accent-teal)"
    },
    {
      title: "Data Science Dashboard",
      subtitle: "Predictive Analysis",
      duration: "Jan 2024 - Mar 2024",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      tech: ["Python", "Pandas", "Scikit-Learn", "Power BI"],
      description: "A data science project analyzing a structured dataset using Python for data preprocessing, visualization, and predictive modeling with an interactive Power BI dashboard.",
      features: ["Preprocessing", "Visualization", "Modeling"],
      github: "https://github.com/GNSReddy/Data-Science-Project",
      color: "#f59e0b"
    }
  ];

  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">Featured <span>Projects</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {projectsData.map((project, index) => (
          <div 
            key={index} 
            className="glass animate-fade-up" 
            style={{ 
              borderRadius: '16px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
              borderTop: `4px solid ${project.color}`
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = `0 10px 30px -10px ${project.color}40`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
            }}
          >
            <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', background: `${project.color}15`, borderRadius: '12px', color: project.color }}>
                  <Code2 size={24} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', padding: '0.5rem' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    <Github size={20} /> <span style={{fontSize: '0.85rem'}}>Repo</span>
                  </a>
                </div>
              </div>
              
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{project.title}</h3>
              {project.subtitle && <p style={{ color: project.color, fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>{project.subtitle}</p>}
              
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', padding: '0.3rem 0.6rem', background: 'rgba(255,255,255,0.05)', display: 'inline-block', borderRadius: '4px' }}>
                Duration: {project.duration}
              </div>

              {project.imageUrl && (
                <div style={{ width: '100%', height: '160px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                  <img src={project.imageUrl} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem', flex: 1 }}>
                {project.description}
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {project.features.map((feature, fIndex) => (
                    <li key={fIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: project.color }}></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                {project.tech.map((tech, tIndex) => (
                  <span 
                    key={tIndex} 
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.25rem 0.6rem', 
                      background: 'var(--bg-primary)', 
                      color: 'var(--text-secondary)', 
                      borderRadius: '4px',
                      border: '1px solid var(--glass-border)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
