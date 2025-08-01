// src/pages/HomePage.jsx

import React, { useRef } from 'react';
import Scanner from '../components/Scanner';
import bgVideo from '../assets/BG1.mp4'; // CRITICAL: Make sure BG1.mp4 is in src/assets

const HomePage = () => {
  const scannerRef = useRef(null);

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const styles = {
    pageContainer: {
        position: 'relative',
        overflow: 'hidden',
    },
    videoBackground: {
        position: 'fixed',
        top: '50%',
        left: '50%',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'translate(-50%, -50%)',
        zIndex: -2,
    },
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        // THIS IS THE FIX: Reduced the opacity of the black overlay
        backgroundColor: 'rgba(0, 0, 0, 0.3)', 
        zIndex: -1,
    },
    content: {
        position: 'relative',
        zIndex: 1,
    },
    heroContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center',
      padding: '0 2rem',
    },
    heroTitle: {
      fontSize: 'clamp(3rem, 7vw, 5rem)',
      fontWeight: 'bold',
      margin: '0',
      lineHeight: '1.2',
      textShadow: '0px 4px 15px rgba(0,0,0,0.5)',
    },
    heroSubtitle: {
      fontSize: '1.2rem',
      color: '#e0e0e0',
      maxWidth: '600px',
      margin: '1rem 0 2rem 0',
      textShadow: '0px 2px 10px rgba(0,0,0,0.5)',
    },
    heroButton: {
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      cursor: 'pointer',
      backgroundColor: '#61dafb',
      border: 'none',
      borderRadius: '8px',
      color: '#282c34',
      fontWeight: 'bold',
      transition: 'transform 0.2s, box-shadow 0.2s',
    },
    scannerSection: {
      padding: '4rem 2rem',
      margin: '0 2rem 4rem 2rem',
      backgroundColor: 'rgba(255, 255, 255, 0.05)', 
      backdropFilter: 'blur(12px)',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    }
  };
  
  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      
      <div style={styles.content}>
        <div style={styles.heroContainer}>
          <h1 style={styles.heroTitle}>Intelligent Waste Sorting, Simplified.</h1>
          <p style={styles.heroSubtitle}>
            Use your camera to instantly identify any waste item and learn how to dispose of it responsibly. Clean planet, clear conscience.
          </p>
          <button 
            onClick={scrollToScanner} 
            style={styles.heroButton}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0px 8px 20px rgba(97, 218, 251, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Get Started
          </button>
        </div>

        <div ref={scannerRef} style={styles.scannerSection}>
          <Scanner />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
