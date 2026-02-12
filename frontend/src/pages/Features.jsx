// frontend/src/pages/Features.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, ShoppingCart, Calendar, Box, Users, HelpCircle, Mail, History, Ticket 
} from 'lucide-react';

const Features = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Explore CampusKart</h1>
        <p className="text-gray-500 mb-10">Everything you need to survive and thrive on campus.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* 1. SELL ITEM */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <Plus className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Sell Item</h3>
            <p className="text-gray-500 text-sm mb-4">Post an item for sale quickly.</p>
            <Link to="/sell" className="text-green-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Get started &rarr;
            </Link>
          </div>

          {/* 2. BUY ITEM */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Buy Item</h3>
            <p className="text-gray-500 text-sm mb-4">Browse items for sale from seniors.</p>
            <Link to="/" className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Get started &rarr;
            </Link>
          </div>

          {/* 3. EVENTS */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Events & Hackathons</h3>
            <p className="text-gray-500 text-sm mb-4">Discover campus events and hackathons.</p>
            <Link to="/events" className="text-purple-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Get started &rarr;
            </Link>
          </div>

          {/* 4. CAMPUS VAULT */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <Box className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">CampusVault</h3>
            <p className="text-gray-500 text-sm mb-4">Secure storage solutions for your stuff.</p>
            <Link to="/vault" className="text-orange-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Get started &rarr;
            </Link>
          </div>

          {/* 5. TEAMMATE FINDER */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Teammate Finder</h3>
            <p className="text-gray-500 text-sm mb-4">Find study partners and project collaborators.</p>
            <Link to="/team" className="text-pink-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Get started &rarr;
            </Link>
          </div>

          {/* 6. HELP & SUPPORT (Custom Card) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mb-4 text-white">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Help & Support</h3>
              <p className="text-gray-500 text-sm mb-4">Get help and raise tickets.</p>
            </div>
            
            <div className="space-y-3 mt-2">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition">
                <Ticket className="w-4 h-4" /> Raise Ticket
              </button>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition">
                <History className="w-4 h-4" /> View History
              </button>
              <div className="pt-2">
                <a href="mailto:helpdesk.campuskart@gmail.com" className="flex items-center gap-2 text-xs text-blue-500 hover:underline bg-blue-50 p-2 rounded">
                  <Mail className="w-3 h-3" /> helpdesk.campuskart@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Features;