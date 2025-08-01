import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        dob: '',
    });
    const { signup } = useAuth();
    const { fullName, email, password, phone, address, dob } = formData;
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
    const onSubmit = e => {
        e.preventDefault();
        signup(formData);
    };
    
    const styles = {
        container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '100px 0 2rem 0' },
        formContainer: { padding: '2rem', backgroundColor: '#282c34', borderRadius: '15px', boxShadow: '0 8px 30px rgba(0,0,0,0.4)', width: '100%', maxWidth: '500px', textAlign: 'center' },
        title: { marginBottom: '2rem' },
        input: { width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1e1e', color: 'white', boxSizing: 'border-box' },
        button: { width: '100%', padding: '0.8rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' },
        linkText: { marginTop: '1rem', color: '#adb5bd' },
        link: { color: '#61dafb', textDecoration: 'none' }
    };

    return (
        <div style={styles.container}>
            <div style={styles.formContainer}>
                <h2 style={styles.title}>Create an Account</h2>
                <form onSubmit={onSubmit}>
                    <input type="text" placeholder="Full Name" name="fullName" value={fullName} onChange={onChange} style={styles.input} required />
                    <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} style={styles.input} required />
                    <input type="password" placeholder="Password (min. 8 characters)" name="password" value={password} onChange={onChange} style={styles.input} required />
                    <input type="tel" placeholder="Phone Number" name="phone" value={phone} onChange={onChange} style={styles.input} />
                    <input type="text" placeholder="Address" name="address" value={address} onChange={onChange} style={styles.input} />
                    <input type="date" placeholder="Date of Birth" name="dob" value={dob} onChange={onChange} style={styles.input} />
                    <button type="submit" style={styles.button}>Sign Up</button>
                </form>
                <p style={styles.linkText}>
                    Already have an account? <NavLink to="/login" style={styles.link}>Login</NavLink>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;