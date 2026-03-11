import React from 'react';
import { Terminal, Lightbulb, Database, Globe, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Terminal size={20} className="text-blue-500" style={{ color: '#3b82f6' }} />,
      skills: [
        { name: "Python", level: 90 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "Web Technologies",
      icon: <Globe size={20} className="text-purple-500" style={{ color: '#8b5cf6' }} />,
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 85 },
        { name: "Flask", level: 80 }
      ]
    },
    {
      title: "Tools / Platforms",
      icon: <Wrench size={20} className="text-teal-500" style={{ color: '#14b8a6' }} />,
      skills: [
        { name: "Excel", level: 85 },
        { name: "Power BI", level: 80 },
        { name: "Git", level: 85 },
        { name: "Maven", level: 75 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Lightbulb size={20} className="text-yellow-500" style={{ color: '#eab308' }} />,
      skills: [
        { name: "Analytical Thinking", level: 95 },
        { name: "Leadership", level: 85 },
        { name: "Adaptability", level: 90 },
        { name: "Problem Solving", level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Technical <span>Skills</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {skillCategories.map((category, catIndex) => (
          <div 
            key={catIndex} 
            className="glass animate-fade-up" 
            style={{ 
              animationDelay: `${catIndex * 0.1}s`,
              padding: '2rem',
              borderRadius: '16px',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                {category.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{category.title}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'var(--bg-primary)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: '0%', 
                        background: 'var(--accent-gradient)',
                        borderRadius: '3px',
                        transition: 'width 1.5s ease-out',
                        animation: `fillBar 1.5s ease-out forwards ${catIndex * 0.1 + skillIndex * 0.1}s`
                      }}
                       
                      className="skill-bar-fill"
                      data-width={`${skill.level}%`}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fillBar {
          from { width: 0%; }
          to { width: var(--final-width); }
        }
        .skill-bar-fill {
           --final-width: 0%;
        }
      `}} />
      {/* Hack to set the custom property after render for the animation to work smoothly */}
      {React.useEffect(() => {
        const bars = document.querySelectorAll('.skill-bar-fill');
        bars.forEach(bar => {
          bar.style.setProperty('--final-width', bar.getAttribute('data-width'));
        });
      }, [])}

    </section>
  );
};

export default Skills;
