import React from 'react';
import GameBoard from '../game/GameBoard';
import bgVideo from '../assets/BG1.mp4';

const GamePage = () => {
  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '2rem', width: '100%', maxWidth: '800px', margin: '80px auto 0 auto' },
    glassCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '1rem' },
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <div style={styles.glassCard}>
          <GameBoard />
        </div>
      </div>
    </div>
  );
};
export default GamePage;