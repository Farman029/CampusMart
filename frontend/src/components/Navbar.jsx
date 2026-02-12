// frontend/src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, ChevronDown, User, LogOut, MessageCircle } from 'lucide-react'; // <--- Added MessageCircle

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  // --- CONCEPT: STATE MANAGEMENT ---
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // --- CONCEPT: HOOKS ---
  const navigate = useNavigate();
  const location = useLocation();

  // Get user details from Local Storage
  const userName = localStorage.getItem('userName') || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  // --- CONCEPT: EVENT HANDLING ---
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
    
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* 1. LOGO SECTION */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-200 transition">
            <ShoppingBag className="w-6 h-6 text-green-600" />
          </div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">
            Campus<span className="text-green-600">Mart</span>
          </span>
        </Link>

        {/* 2. CENTER LINKS (DESKTOP) */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`px-4 py-2 rounded-lg font-medium transition ${
              isActive('/') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:text-green-600'
            }`}
          >
            Home
          </Link>
          <Link to="/features" className="text-gray-600 font-medium hover:text-green-600 transition">Features</Link>
          <Link to="/how-it-works" className="text-gray-600 font-medium hover:text-green-600 transition">How it Works</Link>
          <Link to="/about" className="text-gray-600 font-medium hover:text-green-600 transition">About</Link>
        </div>

        {/* 3. RIGHT ACTIONS */}
        <div className="hidden md:flex items-center gap-4">
          
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              
              {/* SELL BUTTON */}
              <Link to="/sell" className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-green-700 transition shadow-sm hover:shadow-md">
                + Sell Item
              </Link>
              
              {/* --- NEW: MESSAGES BUTTON --- */}
              <Link 
                to="/chat" 
                className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition relative group"
                title="My Messages"
              >
                <MessageCircle className="w-6 h-6" />
                {/* Optional Red Dot for 'New Message' look */}
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
              </Link>
              {/* --------------------------- */}

              {/* PROFILE DROPDOWN */}
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 border border-gray-200 rounded-full pl-1 pr-3 py-1 hover:shadow-sm transition"
                >
                  <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-sm">
                    {userInitial}
                  </div>
                  <span className="font-medium text-gray-700 text-sm">{userName}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-down">
                    <div className="px-4 py-2 text-sm text-gray-400">Account</div>
                    
                    <Link 
                      to="/profile" 
                      onClick={() => setIsDropdownOpen(false)} 
                      className="flex w-full items-center gap-3 px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700 transition"
                    >
                      <User className="w-4 h-4" /> Profile
                    </Link>

                    {/* Also add Messages here for convenience */}
                    <Link 
                      to="/chat" 
                      onClick={() => setIsDropdownOpen(false)} 
                      className="flex w-full items-center gap-3 px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700 transition"
                    >
                      <MessageCircle className="w-4 h-4" /> Messages
                    </Link>

                    <div className="border-t my-1"></div>
                    <button onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // LOGGED OUT STATE
            <div className="flex items-center gap-4">
               <Link to="/login" className="text-green-600 font-bold px-5 py-2.5 border border-green-600 rounded-lg hover:bg-green-50 transition">
                Login
              </Link>
              <Link to="/register" className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-green-700 transition shadow-sm hover:shadow-md">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden text-gray-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 4. MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-4 shadow-lg">
          <Link to="/" className="text-green-600 font-medium bg-green-50 px-4 py-2 rounded">Home</Link>
          <Link to="/features" className="text-gray-600 font-medium hover:text-green-600 transition px-4">Features</Link>
          <Link to="/how-it-works" className="text-gray-600 font-medium hover:text-green-600 transition px-4">How it Works</Link>
          <Link to="/about" className="text-gray-600 font-medium hover:text-green-600 transition px-4">About</Link>
          
          <div className="border-t pt-4 flex flex-col gap-3">
             {isLoggedIn ? (
               <>
                 <Link to="/profile" className="text-gray-600 font-medium px-4 hover:text-green-600">My Profile</Link>
                 <Link to="/chat" className="text-gray-600 font-medium px-4 hover:text-green-600">Messages</Link> {/* Added Mobile Link too */}
                 <button onClick={handleLogout} className="text-red-600 font-bold px-4 text-left">Logout</button>
               </>
             ) : (
               <>
                <Link to="/login" className="text-center border border-green-600 text-green-600 py-2 rounded-lg font-bold">Login</Link>
                <Link to="/register" className="text-center bg-green-600 text-white py-2 rounded-lg font-bold">Sign Up</Link>
               </>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;