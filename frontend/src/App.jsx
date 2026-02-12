// frontend/src/App.jsx
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Chat from './pages/Chat';
// Import Components
import Navbar from './components/Navbar';

// Import Pages
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Home from './pages/Home';
import LandingPage from './pages/LandingPage'; // Import the new page
import Login from './components/Login';
import Register from './components/Register';
import AddProduct from './components/AddProduct';
import Features from './pages/Features';
import ProductDetails from './pages/ProductDetails'
import Profile from './pages/Profile'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true); // Add loading state to prevent flickering

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsLoggedIn(true);
    setLoading(false); // Finished checking
  }, []);

  if (loading) return null; // Or a simple spinner

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">

        {/* Show Navbar on all pages EXCEPT Landing Page (optional preference) 
            OR keep it everywhere. Let's keep it everywhere for navigation consistency. 
        */}
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

        <Routes>
          {/* THE MAIN SWITCH LOGIC */}
          <Route
            path="/"
            element={isLoggedIn ? <Home /> : <LandingPage />}
          />

          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes (Redirect to Login if not logged in) */}
          <Route
            path="/sell"
            element={isLoggedIn ? <AddProduct /> : <Navigate to="/login" />}
          />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/chat" element={isLoggedIn ? <Chat /> : <Navigate to="/login" />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route
            path="/profile"
            element={isLoggedIn ? <Profile setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/login" />}
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;