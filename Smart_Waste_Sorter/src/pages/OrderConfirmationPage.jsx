import React from 'react';
import { useLocation, NavLink } from 'react-router-dom';

const OrderConfirmationPage = () => {
    const location = useLocation();
    const { order } = location.state || {};

    const styles = {
        pageContainer: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            textAlign: 'center',
        },
        title: { fontSize: '3rem', color: '#61dafb' },
        message: { fontSize: '1.2rem', color: '#adb5bd' },
        link: { marginTop: '2rem', color: '#61dafb', textDecoration: 'none', fontSize: '1.1rem' }
    };

    if (!order) {
        return (
            <div style={styles.pageContainer}>
                <h1 style={styles.title}>Thank You!</h1>
                <p style={styles.message}>Your order has been placed successfully.</p>
                <NavLink to="/merchandise" style={styles.link}>← Back to Merchandise</NavLink>
            </div>
        );
    }

    return (
        <div style={styles.pageContainer}>
            <h1 style={styles.title}>Thank You For Your Order!</h1>
            <p style={styles.message}>Your purchase of the {order.product.name} has been confirmed.</p>
            <p style={styles.message}>A confirmation has been sent to your email.</p>
            <NavLink to="/merchandise" style={styles.link}>← Continue Shopping</NavLink>
        </div>
    );
};

export default OrderConfirmationPage;
