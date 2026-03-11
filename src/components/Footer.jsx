import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      borderTop: '1px solid var(--glass-border)', 
      padding: '4rem 2rem 2rem',
      marginTop: '4rem',
      background: 'rgba(10, 10, 15, 0.8)',
      backdropFilter: 'blur(10px)'
    }}>
      <div className="max-w-7xl mx-auto" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        
        <div style={{ textAlign: 'center' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Naga Srinivasa Reddy Gandra</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            "Building solutions through code and continuous learning."
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="https://github.com/GNSReddy" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseEnter={e => e.target.style.color = 'var(--text-primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/gnsr/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseEnter={e => e.target.style.color = '#3b82f6'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
            <Linkedin size={20} />
          </a>
          <a href="mailto:gandranagasrinivasareddy@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseEnter={e => e.target.style.color = '#ef4444'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
            <Mail size={20} />
          </a>
        </div>

        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '1rem 0' }}></div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} Naga Srinivasa Reddy Gandra. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
