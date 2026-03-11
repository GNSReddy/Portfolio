import React from 'react';
import { Trophy, Code, Users } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Code size={24} style={{ color: '#f59e0b' }} />,
      text: "Solved 50+ problems on LeetCode, improving problem-solving and algorithmic thinking skills.",
      highlight: "50+ LeetCode Problems"
    },
    {
      icon: <Users size={24} style={{ color: '#ec4899' }} />,
      text: "Participated in a Hackathon competition, gaining experience in teamwork and rapid problem solving.",
      highlight: "Hackathon Participant"
    }
  ];

  return (
    <section id="achievements" className="section-container">
      <h2 className="section-title">Awards & <span>Achievements</span></h2>
      
      <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        {achievements.map((item, index) => (
          <div 
            key={index} 
            className="glass animate-fade-up" 
            style={{ 
              animationDelay: `${index * 0.15}s`,
              padding: '1.5rem 2rem', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.5rem',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-card)'}
          >
            <div style={{ 
              background: 'rgba(255,255,255,0.05)', 
              padding: '1rem', 
              borderRadius: '12px',
              border: '1px solid var(--glass-border)'
            }}>
              {item.icon}
            </div>
            
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{item.highlight}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.text}</p>
            </div>
            
            <div style={{ marginLeft: 'auto', opacity: 0.1 }}>
              <Trophy size={48} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
