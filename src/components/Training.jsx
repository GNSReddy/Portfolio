import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';

const Training = () => {
  return (
    <section id="training" className="section-container">
      <h2 className="section-title">Summer <span>Training</span></h2>
      
      <div className="glass animate-fade-up" style={{ padding: '2.5rem', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
        {/* Background gradient accent */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}></div>
        
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.8rem', background: 'rgba(139, 92, 246, 0.15)', color: 'var(--accent-purple)', borderRadius: '12px' }}>
                <Briefcase size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-primary)' }}>From Data to Decisions: A Hands-On Approach to Data Science</h3>
                <span style={{ color: 'var(--accent-teal)', fontSize: '0.9rem', fontWeight: 500 }}>Duration: June 2025 – July 2025</span>
              </div>
            </div>
          </div>

          <div style={{ width: '100%', height: '200px', borderRadius: '12px', overflow: 'hidden', marginTop: '1rem' }}>
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" alt="Data Science Training" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', marginTop: '1rem' }}>
            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Covered Topics:</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  "Data Cleaning",
                  "Exploratory Data Analysis",
                  "Data Visualization",
                  "Predictive Modeling"
                ].map((topic, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ArrowRight size={16} className="text-blue-400" /> {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Tools & Technologies:</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn", "MySQL", "Excel", "Power BI"].map((tool, i) => (
                  <span key={i} style={{ 
                    padding: '0.3rem 0.8rem', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--glass-border)',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)'
                  }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Training;
