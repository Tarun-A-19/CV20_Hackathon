// Create a new file: src/components/Sidebar.jsx

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImage from '../assets/image.png';

// --- SVG Icon Components ---
const ScanIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>;
const ServicesIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.38"/><path d="M16 2l6 6h-6V2z"/><path d="M7 11h4"/><path d="M7 15h4"/></svg>;
const GameIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 8h4"/><path d="M7 12h2"/><path d="M13 12h4"/><path d="M13 16h4"/><path d="M7 16h2"/></svg>;
const ChartIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>;
const StoreIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;
const AboutIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>;
const ContactIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const LoginIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>;
const LogoutIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const RewardsIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect x="4" y="4" width="16" height="16"/><path d="M4 12h4"/><path d="M12 12h8"/></svg>;
const CommunityIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const CleanupIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6c-.8.8-2 .8-2.8 0l-12-12c-.8-.8-.8-2 0-2.8l2.6-2.6a2.4 2.4 0 0 1 3.4 0L17 11Z"/></svg>;
const ChatbotIcon = ({ c = 'currentColor' }) => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>;

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { user, logout } = useAuth();
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleLogout = () => {
    logout();
    closeSidebar();
  };

  const styles = {
    overlay: {
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1000,
      opacity: isOpen ? 1 : 0, visibility: isOpen ? 'visible' : 'hidden',
      transition: 'opacity 0.3s ease, visibility 0.3s ease',
    },
    sidebar: {
      position: 'fixed', top: 0, left: 0, width: '280px', height: '100%',
      color: '#adb5bd', display: 'flex', flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto', zIndex: 1001,
      transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
      backgroundColor: 'rgba(33, 37, 41, 0.9)',
      backdropFilter: 'blur(10px)',
      borderRight: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'transform 0.3s ease-in-out',
    },
    sidebarHeader: { padding: '20px', flexShrink: 0, textAlign: 'center' },
    sidebarContent: { flexGrow: 1, overflowY: 'auto', padding: '0 20px' },
    sidebarFooter: { padding: '20px', flexShrink: 0, borderTop: '1px solid #495057' },
    nav: { display: 'flex', flexDirection: 'column', gap: '8px' },
    link: {
      textDecoration: 'none', color: '#adb5bd', padding: '12px 15px',
      borderRadius: '8px', fontWeight: '500', display: 'flex',
      alignItems: 'center', gap: '15px', 
      backgroundColor: 'transparent',
      transition: 'all 0.2s ease-in-out',
    },
    activeLink: { color: '#ffffff', backgroundColor: 'rgba(97, 218, 251, 0.1)', fontWeight: '600' },
    hoverLink: { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
    divider: { border: 'none', borderTop: '1px solid #495057', margin: '20px 0' },
    logoImage: { height: '50px', width: 'auto' },
    profileInfo: { display: 'flex', alignItems: 'center', gap: '10px', color: '#fff' },
    profileAvatar: {
        width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#61dafb',
        color: '#282c34', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 'bold', fontSize: '0.9rem', flexShrink: 0,
    },
    profileName: { fontWeight: '500', fontSize: '1rem' },
  };

  const initials = user ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : '';
  
  const SidebarLink = ({ to, itemName, children, isEnd = false }) => (
    <NavLink
      to={to}
      onClick={closeSidebar}
      onMouseEnter={() => setHoveredItem(itemName)}
      onMouseLeave={() => setHoveredItem(null)}
      style={({ isActive }) => {
        let finalStyle = { ...styles.link };
        if (isActive) finalStyle = { ...finalStyle, ...styles.activeLink };
        if (!isActive && hoveredItem === itemName) finalStyle = { ...finalStyle, ...styles.hoverLink };
        return finalStyle;
      }}
      end={isEnd}
    >
      {children}
    </NavLink>
  );

  return (
    <>
      <div style={styles.overlay} onClick={closeSidebar}></div>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
            <img src={logoImage} alt="EcoLens Logo" style={styles.logoImage} />
        </div>
        
        <div style={styles.sidebarContent}>
            <nav style={styles.nav}>
                <SidebarLink to="/" itemName="scan" isEnd={true}><ScanIcon /><span>Scan Item</span></SidebarLink>
                <SidebarLink to="/services" itemName="services"><ServicesIcon /><span>Services</span></SidebarLink>
                <SidebarLink to="/game" itemName="game"><GameIcon /><span>Game</span></SidebarLink>
                <SidebarLink to="/infographics" itemName="infographics"><ChartIcon /><span>Infographics</span></SidebarLink>
                <SidebarLink to="/merchandise" itemName="merchandise"><StoreIcon /><span>Merchandise</span></SidebarLink>
                <SidebarLink to="/rewards" itemName="rewards"><RewardsIcon /><span>Rewards</span></SidebarLink>
                <SidebarLink to="/community" itemName="community"><CommunityIcon /><span>Community</span></SidebarLink>
                <SidebarLink to="/cleanup-drive" itemName="cleanup"><CleanupIcon /><span>Cleanup Drives</span></SidebarLink>
                <SidebarLink to="/chatbot" itemName="chatbot"><ChatbotIcon /><span>Chatbot</span></SidebarLink>
            </nav>
            <hr style={styles.divider} />
            <nav style={styles.nav}>
                <SidebarLink to="/about" itemName="about"><AboutIcon /><span>About Us</span></SidebarLink>
                <SidebarLink to="/contact" itemName="contact"><ContactIcon /><span>Contact</span></SidebarLink>
            </nav>
        </div>

        <div style={styles.sidebarFooter}>
            {user ? (
              <>
                <div style={styles.profileInfo}>
                    <div style={styles.profileAvatar}>{initials}</div>
                    <span style={styles.profileName}>{user.fullName}</span>
                </div>
                <button onClick={handleLogout} style={{...styles.link, ...styles.logoutButton, width: '100%', marginTop: '15px', cursor: 'pointer' }}>
                    <LogoutIcon /><span>Logout</span>
                </button>
              </>
            ) : (
              <nav style={styles.nav}>
                <SidebarLink to="/login" itemName="login"><LoginIcon /><span>Login</span></SidebarLink>
              </nav>
            )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;