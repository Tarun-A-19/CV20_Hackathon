// src/pages/LoginPage.jsx (Replace the entire file)
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' },
    formContainer: { padding: '2rem', backgroundColor: '#282c34', borderRadius: '15px', boxShadow: '0 8px 30px rgba(0,0,0,0.4)', width: '100%', maxWidth: '400px', textAlign: 'center' },
    title: { marginBottom: '2rem' },
    input: { width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1e1e', color: 'white', boxSizing: 'border-box' },
    button: { width: '100%', padding: '0.8rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' },
    linkText: { marginTop: '1rem', color: '#adb5bd' },
    link: { color: '#61dafb', textDecoration: 'none' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" style={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p style={styles.linkText}>
            Don't have an account? <NavLink to="/signup" style={styles.link}>Sign Up</NavLink>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
