import React from 'react';
import { Lightbulb, Code2, BookOpen } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Lightbulb size={24} className="text-blue-500" style={{ color: '#3b82f6' }} />,
      title: "Problem Solving",
      desc: "50+ LeetCode problems solved"
    },
    {
      icon: <Code2 size={24} className="text-purple-500" style={{ color: '#8b5cf6' }} />,
      title: "Software Development",
      desc: "Python & Backend focused"
    },
    {
      icon: <BookOpen size={24} className="text-teal-500" style={{ color: '#14b8a6' }} />,
      title: "Data Analysis",
      desc: "Extracting insights from data"
    }
  ];

  return (
    <section id="about" className="section-container">
      <h2 className="section-title">About <span>Me</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
        
        {/* Left Side: Profile Card */}
        <div className="glass animate-fade-up" style={{ padding: '2rem', borderRadius: '16px', textAlign: 'center' }}>
          <div style={{ 
            width: '150px', 
            height: '150px', 
            margin: '0 auto 1.5rem', 
            borderRadius: '50%', 
            background: 'var(--accent-gradient)',
            padding: '4px'
          }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <span style={{ fontSize: '3rem', color: 'var(--text-primary)' }}>👨‍💻</span>
            </div>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>Naga Srinivasa Reddy Gandra</h3>
          <p style={{ color: 'var(--accent-blue)', fontWeight: 500, marginBottom: '1rem' }}>B.Tech CSE Student</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '20px', fontSize: '0.85rem' }}>Python</span>
            <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(20, 184, 166, 0.1)', color: '#14b8a6', borderRadius: '20px', fontSize: '0.85rem' }}>Data Science</span>
          </div>
        </div>

        {/* Right Side: Description & Highlights */}
        <div className="animate-fade-up" style={{ animationDelay: '0.2s', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I am currently pursuing a Bachelor of Technology in Computer Science and Engineering. I have a strong foundation in Python programming, backend development, and data analysis. I enjoy building real-world applications and continuously learning new technologies.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {highlights.map((item, index) => (
              <div key={index} className="glass" style={{ padding: '1.25rem', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '1rem', transition: 'transform 0.3s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ padding: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '10px' }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
