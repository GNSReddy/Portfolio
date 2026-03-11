import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="section-container">
      <h2 className="section-title">My <span>Resume</span></h2>
      
      <div className="glass animate-fade-up" style={{ 
        maxWidth: '800px', 
        margin: '0 auto', 
        padding: '3rem 2rem', 
        borderRadius: '16px', 
        textAlign: 'center',
        background: 'linear-gradient(145deg, rgba(25, 25, 35, 0.7), rgba(15, 15, 25, 0.8))'
      }}>
        
        <div style={{ 
          width: '80px', 
          height: '80px', 
          margin: '0 auto 1.5rem', 
          borderRadius: '50%', 
          background: 'rgba(59, 130, 246, 0.1)', 
          color: 'var(--accent-blue)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center'
        }}>
          <FileText size={40} />
        </div>
        
        <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
          Interested in my full profile?
        </h3>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
          You can view my complete resume online or download the PDF version for offline reading. It includes full details about my academic background, technical skills, and projects.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="#" className="btn btn-secondary" style={{ padding: '0.8rem 1.8rem', color: 'var(--text-primary)' }} onClick={(e) => { e.preventDefault(); alert('CV viewer would open here.'); }}>
            <Eye size={18} /> View Resume
          </a>
          
          <a href="/Naga_Srinivasa_Reddy_Gandra_Resume.pdf" download className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', color: 'white' }}>
            <Download size={18} /> Download PDF
          </a>
        </div>

      </div>
    </section>
  );
};

export default Resume;
