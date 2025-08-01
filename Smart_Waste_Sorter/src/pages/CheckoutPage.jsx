// Create a new file: src/pages/CheckoutPage.jsx

import React, { useState } from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // To check if user is logged in

const CheckoutPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { product } = location.state || {}; // Get product data passed from previous page

    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        zipCode: '',
        cardNumber: '',
        expiryDate: '',
        cvc: '',
    });

    const styles = {
        pageContainer: { padding: '4rem 2rem', maxWidth: '1000px', margin: '80px auto 0 auto' },
        title: { textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' },
        gridContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' },
        formContainer: { backgroundColor: '#282c34', padding: '2rem', borderRadius: '15px' },
        summaryContainer: { textAlign: 'left' },
        input: { width: '100%', padding: '0.8rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1e1e', color: 'white', boxSizing: 'border-box' },
        button: { width: '100%', padding: '1rem', border: 'none', borderRadius: '8px', backgroundColor: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem' },
        productImage: { width: '100px', height: '100px', borderRadius: '10px', marginRight: '1rem' },
        productSummary: { display: 'flex', alignItems: 'center', marginBottom: '1.5rem' },
        productName: { fontSize: '1.2rem', fontWeight: 'bold' },
        productPrice: { fontSize: '1.1rem', color: '#adb5bd' },
    };

    if (!product) {
        return (
            <div style={styles.pageContainer}>
                <h2>No product selected.</h2>
                <NavLink to="/merchandise">← Back to Merchandise</NavLink>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            alert('Please log in to complete your purchase.');
            navigate('/login');
            return;
        }
        
        // In a real app, you would process payment here.
        // We will simulate success and save the order to the backend.
        
        const orderDetails = {
            product: { id: product.id, name: product.name, price: product.price },
            shippingAddress: {
                fullName: formData.fullName,
                address: formData.address,
                city: formData.city,
                zipCode: formData.zipCode,
            }
        };

        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': localStorage.getItem('token'), // Send user token for authentication
                },
                body: JSON.stringify(orderDetails),
            });

            if (response.ok) {
                const savedOrder = await response.json();
                // Redirect to confirmation page, passing order details
                navigate('/order-confirmation', { state: { order: savedOrder } });
            } else {
                alert('There was an error placing your order.');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            alert('An error occurred. Please try again.');
        }
    };

    return (
        <div style={styles.pageContainer}>
            <h1 style={styles.title}>Checkout</h1>
            <div style={styles.gridContainer}>
                <div style={styles.formContainer}>
                    <h3>Shipping & Payment Details</h3>
                    <form onSubmit={handleSubmit}>
                        <input name="fullName" placeholder="Full Name" style={styles.input} onChange={handleChange} required />
                        <input name="address" placeholder="Shipping Address" style={styles.input} onChange={handleChange} required />
                        <input name="city" placeholder="City" style={styles.input} onChange={handleChange} required />
                        <input name="zipCode" placeholder="ZIP Code" style={styles.input} onChange={handleChange} required />
                        <hr style={{ margin: '2rem 0', borderColor: '#444' }} />
                        <input name="cardNumber" placeholder="Card Number" style={styles.input} onChange={handleChange} required />
                        <input name="expiryDate" placeholder="MM/YY" style={styles.input} onChange={handleChange} required />
                        <input name="cvc" placeholder="CVC" style={styles.input} onChange={handleChange} required />
                        <button type="submit" style={styles.button}>Place Order</button>
                    </form>
                </div>
                <div style={styles.summaryContainer}>
                    <h3>Order Summary</h3>
                    <div style={styles.productSummary}>
                        <img src={product.image} alt={product.name} style={styles.productImage} />
                        <div>
                            <p style={styles.productName}>{product.name}</p>
                            <p style={styles.productPrice}>{product.price}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;