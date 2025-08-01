import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink, useNavigate } from 'react-router-dom';
import bgVideo from '../assets/BG1.mp4'; // Import the video

const RewardsPage = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [pickupDate, setPickupDate] = useState('');
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');

  const fetchHistory = async () => {
      if (!token) return;
      try {
          const response = await fetch('http://localhost:5000/api/rewards/history', {
              headers: { 'x-auth-token': token }
          });
          if (response.ok) {
              const data = await response.json();
              setHistory(data);
          }
      } catch (error) {
          console.error('Failed to fetch history:', error);
      }
  };

  useEffect(() => {
    if(token) {
        fetchHistory();
    }
  }, [token]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
        const response = await fetch('http://localhost:5000/api/rewards/schedule', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
            body: JSON.stringify({ pickupDate }),
        });
        const data = await response.json();
        if (response.ok) {
            setMessage('Pickup scheduled successfully!');
            fetchHistory();
        } else {
            setMessage(`Error: ${data.msg}`);
        }
    } catch (error) {
        setMessage('An error occurred. Please try again.');
    }
  };
  
  const handleCompletePickup = async (pickupId) => {
      try {
          const response = await fetch(`http://localhost:5000/api/rewards/complete/${pickupId}`, {
              method: 'POST',
              headers: { 'x-auth-token': token },
          });
          if (response.ok) {
              alert('Pickup completed! You earned points!');
              fetchHistory();
          } else {
              const data = await response.json();
              alert(`Error: ${data.msg}`);
          }
      } catch (error) {
          alert('An error occurred.');
      }
  };

  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1000px', margin: '80px auto 0 auto' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    pointsDisplay: { fontSize: '2.5rem', fontWeight: 'bold', color: '#61dafb' },
    merchButton: {
        padding: '0.8rem 1.5rem',
        fontSize: '1rem',
        cursor: 'pointer',
        backgroundColor: 'transparent',
        border: '2px solid #61dafb',
        borderRadius: '8px',
        color: '#61dafb',
        fontWeight: 'bold',
        transition: 'background-color 0.2s, color 0.2s',
        marginTop: '1rem',
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' },
    card: { 
        backgroundColor: 'rgba(255, 255, 255, 0.05)', 
        backdropFilter: 'blur(12px)',
        padding: '2rem', 
        borderRadius: '15px',
        border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    input: { width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', boxSizing: 'border-box' },
    button: { width: '100%', padding: '0.8rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' },
    historyItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #444' },
  };

  if (!user) {
      return (
        <div style={styles.pageContainer}>
            <div style={styles.overlay}></div>
            <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
            <div style={styles.content}>
                <p style={{textAlign: 'center'}}>Please <NavLink to="/login" style={{color: '#61dafb'}}>log in</NavLink> to view your rewards.</p>
            </div>
        </div>
      );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <div style={styles.header}>
            <h1>Your Rewards</h1>
            <p style={styles.pointsDisplay}>{user.rewardPoints || 0} Points</p>
            <p>Use your points to get discounts on our merchandise!</p>
            <button 
                style={styles.merchButton}
                onClick={() => navigate('/merchandise')}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#61dafb'; e.currentTarget.style.color = '#282c34'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#61dafb'; }}
            >
                Browse Merchandise
            </button>
        </div>

        <div style={styles.grid}>
            <div style={styles.card}>
                <h3>Schedule a Weekly Pickup</h3>
                <form onSubmit={handleSchedule}>
                    <p>Select a date for your next waste pickup and earn points!</p>
                    <input type="date" style={styles.input} onChange={(e) => setPickupDate(e.target.value)} required />
                    <button type="submit" style={styles.button}>Schedule Now</button>
                    {message && <p style={{ marginTop: '1rem' }}>{message}</p>}
                </form>
            </div>

            <div style={styles.card}>
                <h3>Pickup History</h3>
                {history.length > 0 ? history.map(p => (
                    <div key={p._id} style={styles.historyItem}>
                    <div>
                        <p style={{ margin: 0 }}>{new Date(p.pickupDate).toLocaleDateString()}</p>
                        <small>Status: {p.status} {p.status === 'Completed' && `(+${p.pointsAwarded} pts)`}</small>
                    </div>
                    {p.status === 'Scheduled' && (
                        <button onClick={() => handleCompletePickup(p._id)} style={{ padding: '5px 10px', cursor: 'pointer' }}>Complete</button>
                    )}
                    </div>
                )) : <p>No pickup history found.</p>}
            </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;