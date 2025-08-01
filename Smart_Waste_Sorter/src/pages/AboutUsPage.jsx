import React from 'react';
import bgVideo from '../assets/BG1.mp4';

const AboutUsPage = () => {
  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '900px', margin: '80px auto 0 auto', textAlign: 'center' },
    glassCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2rem' },
    title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' },
    subtitle: { fontSize: '1.2rem', color: '#adb5bd', marginBottom: '3rem' },
    section: { marginBottom: '3rem', textAlign: 'left' },
    sectionTitle: { fontSize: '2rem', fontWeight: '600', color: '#61dafb', marginBottom: '1rem', borderBottom: '2px solid #61dafb', paddingBottom: '0.5rem', display: 'inline-block' },
    paragraph: { fontSize: '1.1rem', lineHeight: '1.8', color: '#f8f9fa' }
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <div style={styles.glassCard}>
            <h1 style={styles.title}>About EcoLens</h1>
            <p style={styles.subtitle}>Leveraging technology to build a cleaner, more sustainable future.</p>
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Our Mission</h2>
                <p style={styles.paragraph}>Our mission is to demystify waste management and make responsible disposal accessible to everyone. We empower individuals and communities to make smarter decisions about their waste, reducing landfill overflow and promoting a circular economy.</p>
            </div>
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>The Technology</h2>
                <p style={styles.paragraph}>EcoLens uses a sophisticated two-step AI process. A powerful image recognition model identifies objects, coupled with an advanced language model that determines the correct waste category in real-time, providing instant, actionable guidance.</p>
            </div>
        </div>
      </div>
    </div>
  );
};
export default AboutUsPage;