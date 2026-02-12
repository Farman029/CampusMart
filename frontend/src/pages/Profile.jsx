// frontend/src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Package, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: '', email: '', joined: '' });

  useEffect(() => {
    // Get data from LocalStorage
    const name = localStorage.getItem('userName') || 'Student';
    const email = localStorage.getItem('userEmail') || 'student@college.edu';
    
    // Mock date (since we didn't save it, but we can fix that later)
    const joined = "Feb 2026"; 

    setUser({ name, email, joined });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: User Card */}
          <div className="col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              
              {/* Avatar */}
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {user.name.charAt(0).toUpperCase()}
              </div>
              
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 text-sm mb-6">{user.email}</p>

              <div className="space-y-4 text-left border-t pt-6">
                <div className="flex items-center gap-3 text-gray-600">
                  <User className="w-4 h-4" /> 
                  <span className="text-sm">Student</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="w-4 h-4" /> 
                  <span className="text-sm">MAIT, Delhi</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Calendar className="w-4 h-4" /> 
                  <span className="text-sm">Joined {user.joined}</span>
                </div>
              </div>

              <button 
                onClick={handleLogout} 
                className="mt-8 w-full border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-50 transition font-bold text-sm flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Stats & Listings */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">0</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Items Sold</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">0</p>
                  <p className="text-xs text-gray-500 uppercase font-bold">Active Listings</p>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[300px] overflow-hidden">
              <div className="flex border-b">
                <button className="px-6 py-4 text-blue-600 font-bold border-b-2 border-blue-600 bg-blue-50">
                  My Listings
                </button>
                <button className="px-6 py-4 text-gray-500 font-medium hover:text-gray-700">
                  Saved Items
                </button>
              </div>

              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">No items listed yet</h3>
                <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                  You haven't listed any items for sale. Start selling your old books and gadgets today!
                </p>
                <button 
                  onClick={() => navigate('/sell')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg"
                >
                  + Sell Item Now
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;