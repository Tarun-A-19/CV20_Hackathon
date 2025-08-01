import React from 'react';
import { NavLink } from 'react-router-dom';
import bgVideo from '../assets/BG1.mp4';

const MerchandisePage = () => {
    const products = [
        { id: 'rec-backpack', name: 'Recycled Plastic Backpack', description: 'A durable backpack made from 100% recycled plastic bottles.', price: '₹1000', image: 'https://solo-ny.com/cdn/shop/files/UBN780-4_HO_1.jpg?v=1698764332' },
        { id: 'glass-tumblers', name: 'Glass Bottle Tumblers', description: 'Set of four drinking glasses crafted from reclaimed wine bottles.', price: '₹500', image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR-pIkb7AEvW2UeYIQR2uBv4tnFVAXTjYlcKR6mlYnsMltIdMFiXxECQVj5jGaXiAp4TdMhmG_M2GX7NF2Da7iYDD-O0mCRiv7241m9kks9' },
        { id: 'ewaste-coasters', name: 'E-Waste Circuit Board Coasters', description: 'Unique coasters made from obsolete circuit boards.', price: '₹600', image: 'https://images-cdn.ubuy.qa/66348781dfd97e08246da40a-4-pcs-circuit-board-coasters-pcb.jpg ' },
        { id: 'rec-notebook', name: 'Recycled Paper Notebook', description: 'A high-quality notebook with pages made from recycled paper.', price: '₹99', image: 'https://commaproducts.com/cdn/shop/files/E_DAR2696_900x.jpg?v=1747906625' }
    ];
    const styles = {
        pageContainer: { position: 'relative', overflow: 'hidden', minHeight: '100vh' },
        videoBackground: { position: 'fixed', top: '50%', left: '50%', width: '100%', height: '100%', objectFit: 'cover', transform: 'translate(-50%, -50%)', zIndex: -2 },
        overlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: -1 },
        content: { position: 'relative', zIndex: 1, padding: '4rem 2rem', maxWidth: '1200px', margin: '80px auto 0 auto', textAlign: 'center' },
        title: { fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' },
        subtitle: { fontSize: '1.2rem', color: '#adb5bd', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem auto' },
        productGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', textAlign: 'left' },
        productCard: {
            backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(12px)',
            borderRadius: '15px', border: '1px solid rgba(255, 255, 255, 0.1)', overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease', textDecoration: 'none', color: 'white'
        },
        productImage: { width: '100%', height: '250px', objectFit: 'cover' },
        cardContent: { padding: '1.5rem' },
        productName: { fontSize: '1.4rem', fontWeight: '600', marginBottom: '0.5rem' },
        productDescription: { fontSize: '1rem', lineHeight: '1.6', color: '#adb5bd', marginBottom: '1rem' },
        productPrice: { fontSize: '1.2rem', fontWeight: 'bold', color: '#61dafb' }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.overlay}></div>
            <video style={styles.videoBackground} autoPlay loop muted playsInline src={bgVideo} />
            <div style={styles.content}>
                <h1 style={styles.title}>Sustainable Merchandise</h1>
                <p style={styles.subtitle}>Support the circular economy by choosing products crafted from recycled materials.</p>
                <div style={styles.productGrid}>
                    {products.map((product, index) => (
                        <NavLink key={index} to={`/merchandise/${product.id}`} style={styles.productCard}
                            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                            <img src={product.image} alt={product.name} style={styles.productImage} />
                            <div style={styles.cardContent}>
                                <h3 style={styles.productName}>{product.name}</h3>
                                <p style={styles.productDescription}>{product.description}</p>
                                <p style={styles.productPrice}>{product.price}</p>
                            </div>
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default MerchandisePage;