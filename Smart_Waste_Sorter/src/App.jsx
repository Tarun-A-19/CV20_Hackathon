import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import GamePage from './pages/GamePage';
import ServicesPage from './pages/ServicesPage';
import InfographicsPage from './pages/InfographicsPage';
import MerchandisePage from './pages/MerchandisePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { AuthProvider } from './context/AuthContext';
import RewardsPage from './pages/RewardsPage'; // THIS LINE IS THE FIX
import CommunityPage from './pages/CommunityPage';
import CleanupDrivePage from './pages/CleanupDrivePage';
import ChatbotPage from './pages/ChatbotPage';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <AuthProvider>
      <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      <Navbar toggleSidebar={toggleSidebar} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/infographics" element={<InfographicsPage />} />
          <Route path="/merchandise" element={<MerchandisePage />} />
          <Route path="/merchandise/:productId" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/community" element={<CommunityPage />} /> {/* Add this route */}
          <Route path="/cleanup-drive" element={<CleanupDrivePage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}

export default App;