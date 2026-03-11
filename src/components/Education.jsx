import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      institution: "Lovely Professional University",
      degree: "Bachelor of Technology – Computer Science and Engineering",
      score: "CGPA: 7.12",
      period: "2023 – Present",
      status: "current"
    },
    {
      institution: "Sri Srinivasa Gravity Junior College",
      degree: "Intermediate",
      score: "Percentage: 94.5%",
      period: "Completed",
      status: "completed"
    },
    {
      institution: "Geethanjali High School",
      degree: "Matriculation",
      score: "Percentage: 99.83%",
      period: "Completed",
      status: "completed"
    }
  ];

  return (
    <section id="education" className="section-container">
      <h2 className="section-title">My <span>Education</span></h2>
      
      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        {/* Timeline Line */}
        <div style={{ 
          position: 'absolute', 
          left: '24px', 
          top: '0', 
          bottom: '0', 
          width: '2px', 
          background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-purple), transparent)',
          opacity: 0.3
        }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {educationData.map((item, index) => (
            <div key={index} className="animate-fade-up" style={{ animationDelay: `${index * 0.1}s`, position: 'relative', paddingLeft: '4rem' }}>
              
              {/* Timeline Dot */}
              <div style={{
                position: 'absolute',
                left: '11px',
                top: '0',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: item.status === 'current' ? 'var(--accent-blue)' : 'var(--bg-secondary)',
                border: `3px solid ${item.status === 'current' ? 'var(--bg-primary)' : 'var(--accent-purple)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: item.status === 'current' ? '0 0 15px rgba(59, 130, 246, 0.5)' : 'none'
              }}>
                <GraduationCap size={14} color={item.status === 'current' ? 'white' : 'var(--accent-purple)'} />
              </div>

              {/* Card */}
              <div className="glass" style={{
                padding: '1.5rem',
                borderRadius: '12px',
                position: 'relative',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>{item.institution}</h3>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-teal)', background: 'rgba(20, 184, 166, 0.1)', padding: '0.25rem 0.75rem', borderRadius: '20px' }}>
                    <Calendar size={14} /> {item.period}
                  </span>
                </div>
                
                <h4 style={{ fontSize: '1.05rem', color: 'var(--accent-blue)', fontWeight: 500, marginBottom: '0.75rem' }}>{item.degree}</h4>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                  <Award size={16} style={{ color: 'var(--accent-purple)' }} />
                  <span style={{ fontWeight: 500 }}>{item.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
