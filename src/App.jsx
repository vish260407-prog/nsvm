import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Calculator from './components/Calculator';

// Admin Components
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import Login from './admin/Login';
import ManageGallery from './admin/ManageGallery';
import ManageServices from './admin/ManageServices';
import ManageTestimonials from './admin/ManageTestimonials';
import ManagePricing from './admin/ManagePricing';
import Leads from './admin/Leads';
import SEO from './components/SEO';
import { dataStore } from './utils/dataStore';

const ProtectedRoute = ({ children }) => {
  if (!dataStore.isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

const PublicLayout = () => (
  <>
    <SEO />
    <Navbar />
    <main>
      <Hero />
      <TrustStrip />
      <Services />
      <Calculator />
      <Gallery />
      <WhyChooseUs />
      <About />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
    <ScrollToTop />
  </>
);

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<PublicLayout />} />
        <Route path="/admin/login" element={<Login />} />
        
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gallery" element={<ManageGallery />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="testimonials" element={<ManageTestimonials />} />
          <Route path="pricing" element={<ManagePricing />} />
          <Route path="leads" element={<Leads />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
