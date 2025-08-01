// src/components/Navbar.jsx (Replace the entire file)
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import logoImage from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';

const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
};

const Navbar = ({ toggleSidebar }) => { // Accept toggleSidebar as a prop
  const { isAuthenticated, user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const windowWidth = useWindowWidth();
  const isMobile = windowWidth < 1024;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    navbar: {
      position: 'fixed', top: 0, left: 0, width: '100%', display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', padding: '0.75rem 2rem', zIndex: 999, // Lower z-index than sidebar
      transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease',
      backgroundColor: isScrolled ? 'rgba(20, 20, 20, 0.7)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
      boxSizing: 'border-box',
    },
    logoLink: { display: 'flex', alignItems: 'center', textDecoration: 'none' },
    logoImage: { height: '50px', width: 'auto' },
    rightSection: { display: 'flex', alignItems: 'center', gap: '1.75rem' },
    linksContainer: { listStyle: 'none', display: 'flex', alignItems: 'center', gap: '1.75rem', margin: 0, padding: 0 },
    navLink: (isActive) => ({ color: isActive ? '#61dafb' : '#FFFFFF', textDecoration: 'none', fontWeight: 500, transition: 'color 0.3s ease', whiteSpace: 'nowrap' }),
    loginButton: {
      padding: '8px 20px', border: `1.5px solid #FFFFFF`, borderRadius: '8px',
      backgroundColor: 'transparent', color: '#FFFFFF', cursor: 'pointer',
      textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease',
    },
    hamburgerIcon: { fontSize: '2rem', color: '#FFFFFF', background: 'none', border: 'none', cursor: 'pointer' }
  };

  const linkHoverStyle = { color: '#61dafb' };
  const buttonHoverStyle = { borderColor: '#61dafb', color: '#61dafb' };
  const handleMouseEnter = (item) => setHoveredItem(item);
  const handleMouseLeave = () => setHoveredItem(null);

  return (
    <nav style={styles.navbar}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button style={styles.hamburgerIcon} onClick={toggleSidebar}>☰</button>
        <NavLink to="/" style={styles.logoLink}>
          <img src={logoImage} alt="EcoLens Logo" style={styles.logoImage} />
        </NavLink>
      </div>
      
      {!isMobile && ( // Hide the main links on mobile
        <div style={styles.rightSection}>
            <ul style={styles.linksContainer}>
              <li><NavLink to="/" style={({ isActive }) => ({ ...styles.navLink(isActive), ...(!isActive && hoveredItem === 'scan' ? linkHoverStyle : {}) })} onMouseEnter={() => handleMouseEnter('scan')} onMouseLeave={handleMouseLeave}>Scan Item</NavLink></li>
              <li><NavLink to="/services" style={({ isActive }) => ({ ...styles.navLink(isActive), ...(!isActive && hoveredItem === 'services' ? linkHoverStyle : {}) })} onMouseEnter={() => handleMouseEnter('services')} onMouseLeave={handleMouseLeave}>Services</NavLink></li>
              <li><NavLink to="/game" style={({ isActive }) => ({ ...styles.navLink(isActive), ...(!isActive && hoveredItem === 'game' ? linkHoverStyle : {}) })} onMouseEnter={() => handleMouseEnter('game')} onMouseLeave={handleMouseLeave}>Game</NavLink></li>
              <li><NavLink to="/merchandise" style={({ isActive }) => ({ ...styles.navLink(isActive), ...(!isActive && hoveredItem === 'merchandise' ? linkHoverStyle : {}) })} onMouseEnter={() => handleMouseEnter('merchandise')} onMouseLeave={handleMouseLeave}>Merchandise</NavLink></li>
            </ul>
            {isAuthenticated && user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'white', whiteSpace: 'nowrap' }}>Hi, {user.fullName}</span>
                    <button onClick={logout} style={{ ...styles.loginButton, ...(hoveredItem === 'logout' ? buttonHoverStyle : {}) }} onMouseEnter={() => handleMouseEnter('logout')} onMouseLeave={handleMouseLeave}>Logout</button>
                </div>
            ) : (
                <NavLink to="/login" style={{ ...styles.loginButton, ...(hoveredItem === 'login' ? buttonHoverStyle : {}) }} onMouseEnter={() => handleMouseEnter('login')} onMouseLeave={handleMouseLeave}>Login</NavLink>
            )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
