import React from 'react';
import bgVideo from '../assets/BG1.mp4';

const ContactUsPage = () => {
  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.3)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1100px', margin: '80px auto 0 auto' },
    glassCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2rem' },
    title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' },
    subtitle: { fontSize: '1.2rem', color: '#adb5bd', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem auto', textAlign: 'center' },
    contentWrapper: { display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center', alignItems: 'flex-start' },
    formContainer: { flex: '1 1 400px' },
    infoContainer: { flex: '1 1 300px', textAlign: 'left' },
    formTitle: { fontSize: '2rem', marginBottom: '1.5rem' },
    input: { width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', boxSizing: 'border-box', fontSize: '1rem' },
    textarea: { width: '100%', padding: '0.8rem', marginBottom: '1.5rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', boxSizing: 'border-box', fontSize: '1rem', minHeight: '150px', resize: 'vertical' },
    button: { width: '100%', padding: '0.8rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem' },
    infoItem: { marginBottom: '1.5rem' },
    infoIcon: { fontSize: '1.5rem', marginRight: '1rem', color: '#61dafb' },
    infoTitle: { fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.25rem' },
    infoText: { color: '#adb5bd', margin: 0 }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <h1 style={styles.title}>Get In Touch</h1>
        <p style={styles.subtitle}>Have a question, suggestion, or partnership inquiry? We'd love to hear from you.</p>
        <div style={styles.glassCard}>
            <div style={styles.contentWrapper}>
                <div style={styles.formContainer}>
                    <h2 style={styles.formTitle}>Send us a Message</h2>
                    <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                        <input type="text" placeholder="Your Name" style={styles.input} required />
                        <input type="email" placeholder="Your Email" style={styles.input} required />
                        <textarea placeholder="Your Message" style={styles.textarea} required></textarea>
                        <button type="submit" style={styles.button}>Send Message</button>
                    </form>
                </div>
                <div style={styles.infoContainer}>
                    <div style={styles.infoItem}><h3 style={styles.infoTitle}><span style={styles.infoIcon}>📍</span> Address</h3><p style={styles.infoText}>123 Green Way, Eco City, Earth 54321</p></div>
                    <div style={styles.infoItem}><h3 style={styles.infoTitle}><span style={styles.infoIcon}>✉️</span> Email</h3><p style={styles.infoText}>contact@ecolens.com</p></div>
                    <div style={styles.infoItem}><h3 style={styles.infoTitle}><span style={styles.infoIcon}>📞</span> Phone</h3><p style={styles.infoText}>(123) 456-7890</p></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
export default ContactUsPage;