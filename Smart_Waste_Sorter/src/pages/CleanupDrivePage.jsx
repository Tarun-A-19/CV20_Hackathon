import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import bgVideo from '../assets/BG1.mp4'; // Import the video

const CleanupDrivePage = () => {
    const { isAuthenticated, user, token } = useAuth();
    const [events, setEvents] = useState([]);

    const fetchEvents = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/events');
            if (response.ok) {
                const data = await response.json();
                setEvents(data);
            }
        } catch (error) {
            console.error('Failed to fetch events:', error);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleRegister = async (eventId) => {
        if (!isAuthenticated) {
            alert('Please log in to register for an event.');
            return;
        }
        try {
            const response = await fetch(`http://localhost:5000/api/events/register/${eventId}`, {
                method: 'POST',
                headers: { 'x-auth-token': token },
            });
            const data = await response.json();
            if (response.ok) {
                alert('Successfully registered for the event!');
                fetchEvents(); // Refresh events to update the registration status
            } else {
                alert(`Error: ${data.msg}`);
            }
        } catch (error) {
            console.error('Registration error:', error);
        }
    };

    const styles = {
        pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
        videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
        overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
        content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1000px', margin: '80px auto 0 auto' },
        title: { textAlign: 'center', fontSize: '3rem', fontWeight: 'bold' },
        subtitle: { textAlign: 'center', fontSize: '1.2rem', color: '#adb5bd', margin: '0 auto 4rem auto', maxWidth: '700px' },
        eventCard: { 
            backgroundColor: 'rgba(255, 255, 255, 0.05)', 
            backdropFilter: 'blur(12px)',
            padding: '2rem', 
            borderRadius: '15px', 
            marginBottom: '2rem', 
            border: '1px solid rgba(255, 255, 255, 0.1)' 
        },
        eventHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' },
        eventTitle: { fontSize: '1.8rem', color: '#61dafb', margin: 0 },
        eventDate: { fontWeight: 'bold' },
        eventLocation: { color: '#adb5bd', margin: '0.5rem 0 1rem 0' },
        eventDescription: { lineHeight: '1.6' },
        registerButton: { padding: '0.7rem 1.5rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer', marginTop: '1.5rem' },
        registeredButton: { padding: '0.7rem 1.5rem', border: 'none', borderRadius: '8px', backgroundColor: '#4CAF50', color: 'white', fontWeight: 'bold', marginTop: '1.5rem' },
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.overlay}></div>
            <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
            <div style={styles.content}>
                <h1 style={styles.title}>Community Cleanup Drives</h1>
                <p style={styles.subtitle}>Join a local event, meet like-minded people, and make a tangible impact on our environment. Be a part of the solution!</p>

                <div>
                    {events.length > 0 ? events.map(event => {
                        const isRegistered = user && event.registrants.some(r => r.user === user._id);
                        return (
                            <div key={event._id} style={styles.eventCard}>
                                <div style={styles.eventHeader}>
                                    <h2 style={styles.eventTitle}>{event.title}</h2>
                                    <p style={styles.eventDate}>{new Date(event.date).toLocaleDateString()}</p>
                                </div>
                                <p style={styles.eventLocation}>📍 {event.location}</p>
                                <p style={styles.eventDescription}>{event.description}</p>
                                {isRegistered ? (
                                    <button style={styles.registeredButton} disabled>✓ Registered</button>
                                ) : (
                                    <button onClick={() => handleRegister(event._id)} style={styles.registerButton}>Register Now</button>
                                )}
                            </div>
                        );
                    }) : <p style={{textAlign: 'center'}}>No upcoming events. Check back soon!</p>}
                </div>
            </div>
        </div>
    );
};

export default CleanupDrivePage;