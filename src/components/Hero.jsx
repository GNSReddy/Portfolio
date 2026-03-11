import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  const [typingText, setTypingText] = useState('');
  const roles = [
    "Computer Science Student",
    "Python Developer",
    "Data Science Enthusiast",
    "Software Developer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setTypingText(prev => prev + currentRole[charIndex]);
        setCharIndex(charIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setTypingText('');
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, roleIndex]);

  return (
    <section id="home" className="section-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '120px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center', width: '100%' }}>
        
        {/* Left Content */}
        <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span style={{ color: 'var(--accent-teal)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
              Welcome to my portfolio
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginTop: '0.5rem' }}>
              Hi, I'm <br />
              <span className="text-gradient">Naga Srinivasa</span>
            </h1>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '0.5rem', minHeight: '2.5rem' }}>
              {typingText}<span style={{ animation: 'blink 1s infinite' }}>|</span>
            </h2>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', lineHeight: 1.8 }}>
            "I enjoy building practical software solutions, analyzing data to generate insights, and solving real-world problems using technology."
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#resume" className="btn btn-secondary">
              Download Resume <Download size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary" style={{ border: 'none', background: 'rgba(255,255,255,0.05)' }}>
              Contact Me <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Right Content - Avatar/Graphics */}
        <div className="animate-fade-up" style={{ animationDelay: '0.2s', display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <div 
            className="glass"
            style={{ 
              width: '350px', 
              height: '350px', 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
              border: '2px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Placeholder for actual image */}
            <div style={{ fontSize: '6rem', color: 'var(--accent-purple)', opacity: 0.5 }}>
              NSR
            </div>
            
            {/* Floating Icons */}
            <div className="glass" style={{ position: 'absolute', top: '10%', left: '-5%', padding: '0.75rem', borderRadius: '12px', animation: 'float 6s infinite ease-in-out' }}>
              <span style={{ fontSize: '1.5rem', color: '#3b82f6', fontWeight: 'bold' }}>Py</span>
            </div>
            <div className="glass" style={{ position: 'absolute', bottom: '15%', right: '-5%', padding: '0.75rem', borderRadius: '12px', animation: 'float 8s infinite ease-in-out reverse' }}>
              <span style={{ fontSize: '1.5rem', color: '#14b8a6', fontWeight: 'bold' }}>{`{ }`}</span>
            </div>
            <div className="glass" style={{ position: 'absolute', top: '20%', right: '5%', padding: '0.75rem', borderRadius: '12px', animation: 'float 7s infinite ease-in-out' }}>
               <span style={{ fontSize: '1.2rem' }}>📊</span>
            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}} />
    </section>
  );
};

export default Hero;
