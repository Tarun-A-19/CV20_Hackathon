import React from 'react';
import bgVideo from '../assets/BG1.mp4';

const ServicesPage = () => {
  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1200px', margin: '80px auto 0 auto', textAlign: 'center' },
    title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' },
    subtitle: { fontSize: '1.2rem', color: '#adb5bd', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem auto' },
    servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left' },
    serviceCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)',
      padding: '2rem', borderRadius: '15px', border: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    cardIcon: { fontSize: '2.5rem', color: '#61dafb', marginBottom: '1rem' },
    cardTitle: { fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' },
    cardDescription: { fontSize: '1rem', lineHeight: '1.6', color: '#adb5bd' }
  };

  const services = [
    { icon: '♻️', title: 'AI-Powered Waste Identification', description: 'Our core service. Use our advanced AI to instantly recognize any waste item through your camera and learn its specific waste category.' },
    { icon: '📚', title: 'Educational Resources', description: 'Access our comprehensive library of infographics and guides to learn more about the importance of waste segregation and its impact.' },
    { icon: '🎮', title: 'Interactive Learning Games', description: 'Engage with our fun, interactive sorting game designed to test and improve your waste segregation knowledge in a playful way.' },
    { icon: '🏢', title: 'Corporate & Campus Programs', description: 'We offer tailored programs for businesses and educational institutions to help implement effective waste management strategies.' },
    { icon: '📈', title: 'Personal Impact Tracking', description: 'A future feature to help you track your sorted waste, view your recycling statistics, and see your positive environmental impact.' },
    { icon: '🤝', title: 'Community Support', description: 'Connect with a community of environmentally-conscious individuals. Share tips, ask questions, and collaborate on building a sustainable future.' }
  ];

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <h1 style={styles.title}>Our Services</h1>
        <p style={styles.subtitle}>We are dedicated to providing innovative solutions and educational tools to promote effective waste management.</p>
        <div style={styles.servicesGrid}>
          {services.map((service, index) => (
            <div 
              key={index} 
              style={styles.serviceCard}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={styles.cardIcon}>{service.icon}</div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ServicesPage;