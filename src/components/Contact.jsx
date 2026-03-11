import React from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">Get In <span>Touch</span></h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Contact Info Card */}
        <div className="glass animate-fade-up" style={{ padding: '2.5rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Contact Information</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Feel free to reach out to me for any opportunities or collaborations.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <a href="mailto:gandranagasrinivasareddy@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)' }} className="contact-link">
              <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '12px' }}>
                <Mail size={24} />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Email Me</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 500, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>gandranagasrinivasareddy@gmail.com</p>
              </div>
            </a>

            <a href="tel:+917285962319" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)' }} className="contact-link">
              <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '12px' }}>
                <Phone size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Call Me</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>+91 7285962319</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/gnsr/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)' }} className="contact-link">
              <div style={{ padding: '0.75rem', background: 'rgba(14, 165, 233, 0.1)', color: '#0ea5e9', borderRadius: '12px' }}>
                <Linkedin size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>LinkedIn</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>linkedin.com/in/gnsr</p>
              </div>
            </a>

            <a href="https://github.com/GNSReddy" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-primary)' }} className="contact-link">
              <div style={{ padding: '0.75rem', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', borderRadius: '12px' }}>
                <Github size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>GitHub</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>github.com/GNSReddy</p>
              </div>
            </a>
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            .contact-link {
              transition: transform 0.2s ease;
            }
            .contact-link:hover {
              transform: translateX(5px);
            }
          `}} />
        </div>

        {/* Contact Form Placeholder */}
        <div className="glass animate-fade-up" style={{ animationDelay: '0.2s', padding: '2.5rem', borderRadius: '16px' }}>
           <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Send a Message</h3>
           
           <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => { e.preventDefault(); alert('Thank you! Your message has been sent successfully.'); e.target.reset(); }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Your Name</label>
               <input type="text" id="name" name="name" required placeholder="John Doe" style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none' }} />
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <label htmlFor="email" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Your Email</label>
               <input type="email" id="email" name="email" required placeholder="john@example.com" style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none' }} />
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               <label htmlFor="message" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message (Comment)</label>
               <textarea id="message" name="message" required rows="4" placeholder="How can I help you? Leave a comment..." style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', borderRadius: '8px', outline: 'none', resize: 'vertical' }}></textarea>
             </div>
             
             <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>
               Send Message <Send size={18} />
             </button>
           </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
