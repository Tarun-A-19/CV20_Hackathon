// Create a new file: src/pages/ProductDetailPage.jsx

import React from 'react';
import { useParams, NavLink, useNavigate } from 'react-router-dom';

// In a real application, you would fetch this data from your backend.
// For now, we use a static list that matches the merchandise page.
    const products = [
        { id: 'rec-backpack', name: 'Recycled Plastic Backpack', description: 'A durable backpack made from 100% recycled plastic bottles.', price: '₹1000', image: 'https://solo-ny.com/cdn/shop/files/UBN780-4_HO_1.jpg?v=1698764332' },
        { id: 'glass-tumblers', name: 'Glass Bottle Tumblers', description: 'Set of four drinking glasses crafted from reclaimed wine bottles.', price: '₹500', image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR-pIkb7AEvW2UeYIQR2uBv4tnFVAXTjYlcKR6mlYnsMltIdMFiXxECQVj5jGaXiAp4TdMhmG_M2GX7NF2Da7iYDD-O0mCRiv7241m9kks9' },
        { id: 'ewaste-coasters', name: 'E-Waste Circuit Board Coasters', description: 'Unique coasters made from obsolete circuit boards.', price: '₹600', image: 'https://images-cdn.ubuy.qa/66348781dfd97e08246da40a-4-pcs-circuit-board-coasters-pcb.jpg ' },
        { id: 'rec-notebook', name: 'Recycled Paper Notebook', description: 'A high-quality notebook with pages made from recycled paper.', price: '₹99', image: 'https://commaproducts.com/cdn/shop/files/E_DAR2696_900x.jpg?v=1747906625' }
    ];

const ProductDetailPage = () => {
  const { productId } = useParams(); // Get the product ID from the URL
  const navigate = useNavigate();
  const product = products.find(p => p.id === productId);

  const styles = {
    pageContainer: {
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '80px auto 0 auto',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '3rem',
      alignItems: 'center',
    },
    imageContainer: {
      width: '100%',
    },
    productImage: {
      width: '100%',
      borderRadius: '15px',
    },
    detailsContainer: {
      textAlign: 'left',
    },
    productName: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
    },
    productDescription: {
      fontSize: '1.1rem',
      lineHeight: '1.8',
      color: '#adb5bd',
      marginBottom: '2rem',
    },
    productPrice: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#61dafb',
      marginBottom: '2rem',
    },
    buyButton: {
      padding: '1rem 2.5rem',
      fontSize: '1.2rem',
      cursor: 'pointer',
      backgroundColor: '#61dafb',
      border: 'none',
      borderRadius: '8px',
      color: '#282c34',
      fontWeight: 'bold',
      transition: 'filter 0.2s',
    },
    backLink: {
        display: 'inline-block',
        marginTop: '3rem',
        color: '#61dafb',
        textDecoration: 'none',
    }
  };

  const handleBuyNow = () => {
    navigate('/checkout', { state: { product } });
  };

  if (!product) {
    return (
        <div style={styles.pageContainer}>
            <h2>Product not found!</h2>
            <NavLink to="/merchandise" style={styles.backLink}>← Back to Merchandise</NavLink>
        </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.gridContainer}>
        <div style={styles.imageContainer}>
          <img src={product.image} alt={product.name} style={styles.productImage} />
        </div>
        <div style={styles.detailsContainer}>
          <h1 style={styles.productName}>{product.name}</h1>
          <p style={styles.productDescription}>{product.description}</p>
          <p style={styles.productPrice}>{product.price}</p>
          <button 
            style={styles.buyButton}
            onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(1)'}
            onClick={handleBuyNow}
          >
            Buy Now
          </button>
        </div>
      </div>
      <NavLink to="/merchandise" style={styles.backLink}>← Back to All Products</NavLink>
    </div>
  );
};

export default ProductDetailPage;
