import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

// Public Pages
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import AboutUs from './Pages/AboutUs';
import Services from './Pages/Services';
import Jobs from './Pages/Jobs';
import ForEmployeers from './Pages/ForEmployeers';
import ForWorkers from './Pages/ForWorkers';
import Countries from './Pages/Countries';
import Contact from './Pages/Contact';

// Admin Pages
import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';

// Styles
import "./styles/App.css";
import "./styles/New.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check auth state
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes with Navbar & Footer */}
        <Route path="/" element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        } />
        <Route path="/about" element={
          <>
            <Navbar />
            <AboutUs />
            <Footer />
          </>
        } />
        <Route path="/services" element={
          <>
            <Navbar />
            <Services />
            <Footer />
          </>
        } />
        <Route path="/jobs" element={
          <>
            <Navbar />
            <Jobs />
            <Footer />
          </>
        } />
        <Route path="/employers" element={
          <>
            <Navbar />
            <ForEmployeers />
            <Footer />
          </>
        } />
        <Route path="/workers" element={
          <>
            <Navbar />
            <ForWorkers />
            <Footer />
          </>
        } />
        <Route path="/countries" element={
          <>
            <Navbar />
            <Countries />
            <Footer />
          </>
        } />
        <Route path="/contact" element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        } />

        {/* Admin Routes - No Navbar/Footer */}
        <Route 
          path="/admin" 
          element={
            user ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={setUser} />
          } 
        />
        <Route 
          path="/admin/dashboard" 
          element={
            user ? <AdminDashboard user={user} onLogout={() => setUser(null)} /> : <Navigate to="/admin" />
          } 
        />
        
        {/* 404 Page */}
        <Route path="*" element={
          <>
            <Navbar />
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-[#c9a84c]">404</h1>
                <p className="text-gray-500 mt-2">Page not found</p>
                <a href="/" className="text-[#c9a84c] mt-4 inline-block">Go Home →</a>
              </div>
            </div>
            <Footer />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;