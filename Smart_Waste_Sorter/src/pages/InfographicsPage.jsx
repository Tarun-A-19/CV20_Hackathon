// ===================================================================
// FILE: src/pages/InfographicsPage.jsx
// ===================================================================
import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement } from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import bgVideo from '../assets/BG1.mp4';

// Register the components from Chart.js that we'll be using
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement);

const InfographicsPage = () => {
  const styles = {
    pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
    videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
    overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
    content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1200px', margin: '80px auto 0 auto', textAlign: 'center' },
    title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' },
    subtitle: { fontSize: '1.2rem', color: '#adb5bd', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem auto' },
    gridContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' },
    chartCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)', 
      backdropFilter: 'blur(12px)',
      padding: '2rem', 
      borderRadius: '15px', 
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    chartTitle: { fontSize: '1.5rem', marginBottom: '1.5rem', color: '#FFFFFF' }
  };

  // --- Data for the Charts ---
  const doughnutData = {
    labels: ['Organic', 'Paper', 'Plastic', 'E-Waste', 'Glass', 'Other'],
    datasets: [{
        label: '% of Waste',
        data: [45, 25, 15, 5, 5, 5],
        backgroundColor: ['rgba(75, 192, 192, 0.7)', 'rgba(54, 162, 235, 0.7)', 'rgba(255, 206, 86, 0.7)', 'rgba(255, 99, 132, 0.7)', 'rgba(153, 102, 255, 0.7)', 'rgba(201, 203, 207, 0.7)'],
        borderColor: ['#1E293B'], // A dark border for contrast
        borderWidth: 2,
    }],
  };
  const barData = {
    labels: ['Household', 'Industrial', 'Campus'],
    datasets: [{
        label: 'Waste in Tons per Year',
        data: [600, 1200, 200],
        backgroundColor: 'rgba(97, 218, 251, 0.7)',
        borderColor: 'rgba(97, 218, 251, 1)',
        borderWidth: 1,
    }],
  };
  const lineData = {
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    datasets: [{
        label: 'Global Recycling Rate (%)',
        data: [28, 30, 32, 35, 38, 42],
        fill: true,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.2,
    }],
  };
  
  // Set default colors for Chart.js text to make it visible on the dark background
  ChartJS.defaults.color = '#fff';
  ChartJS.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

  return (
    <div style={styles.pageContainer}>
      <div style={styles.overlay}></div>
      <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
      <div style={styles.content}>
        <h1 style={styles.title}>Waste Infographics</h1>
        <p style={styles.subtitle}>Visualizing the data behind waste management to understand our collective impact and the importance of proper sorting.</p>
        <div style={styles.gridContainer}>
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Household Waste Composition</h3>
            <Doughnut data={doughnutData} />
          </div>
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Waste Generation by Sector</h3>
            <Bar data={barData} />
          </div>
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Projected Recycling Rates</h3>
            <Line data={lineData} />
          </div>
        </div>
      </div>
    </div>
  );
};
export default InfographicsPage;
