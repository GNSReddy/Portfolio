import React from 'react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

const Certificates = () => {
  const certs = [
    { 
      name: "Cloud Computing", 
      issuer: "NPTEL", 
      date: "Apr 2025", 
      color: "var(--accent-blue)",
      duration: "12 Weeks",
      link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S133730070204235101.pdf",
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800"
    },
    { 
      name: "Legacy Responsive Web Design", 
      issuer: "freeCodeCamp", 
      date: "Nov 2025", 
      color: "var(--accent-purple)",
      duration: "300 Hours",
      link: "https://www.freecodecamp.org/certification/gandranagasrinivasareddy/responsive-web-design",
      imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="certificates" className="section-container">
      <h2 className="section-title">My <span>Certificates</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {certs.map((cert, index) => (
          <div 
            key={index} 
            className="glass animate-fade-up" 
            style={{ 
              animationDelay: `${index * 0.15}s`,
              padding: '1.5rem',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              transition: 'transform 0.3s ease, border-color 0.3s ease',
              border: '1px solid var(--glass-border)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.borderColor = cert.color;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--glass-border)';
            }}
          >
            <div style={{ width: '100%', height: '180px', borderRadius: '8px', overflow: 'hidden' }}>
              <img src={cert.imageUrl} alt={cert.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginTop: '0.5rem' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                background: `${cert.color}15`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: cert.color,
                flexShrink: 0
              }}>
                <Award size={24} />
              </div>
              
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{cert.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  <CheckCircle size={14} style={{ color: cert.color }} />
                  <span>{cert.issuer}</span>
                  <span style={{ opacity: 0.5 }}>|</span>
                  <span>{cert.date}</span>
                  <span style={{ opacity: 0.5 }}>|</span>
                  <span>Duration: {cert.duration}</span>
                </div>
              </div>
            </div>
            
            <a href={cert.link} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: '100%', marginTop: 'auto', padding: '0.5rem', fontSize: '0.9rem' }}>
              Verify Certificate <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
