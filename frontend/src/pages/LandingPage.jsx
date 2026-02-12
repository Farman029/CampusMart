// frontend/src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Calendar, Users, Shield, ArrowRight, CheckCircle } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative bg-gradient-to-br from-emerald-900 via-green-800 to-lime-600 min-h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden">
        
        {/* Background decorative circles (Optional) */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-500 opacity-10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-white">
          <div className="inline-block bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-6 border border-white/20">
            ✨ India's Premier College Marketplace
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Your Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Marketplace</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect, trade, and collaborate with your college community. Buy and sell items, discover events, find study partners, and build lasting connections.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/register" 
              className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold text-lg transition transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg transition"
            >
              Already have an account?
            </Link>
          </div>
        </div>
      </div>

      {/* 2. FEATURES GRID */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need for Campus Life</h2>
            <p className="text-gray-500 max-w-xl mx-auto">From buying textbooks to finding study partners, CampusKart has you covered.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition border border-gray-100 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Buy & Sell</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Trade items safely within your college community. Books, gadgets, and more.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition border border-gray-100 group">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Campus Events</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Discover and participate in college fests, workshops, and seminars.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition border border-gray-100 group">
              <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Find Teammates</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Connect with study partners and project collaborators easily.</p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition border border-gray-100 group">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CampusVault</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Secure storage solutions and verified listings for your belongings.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. WHY CHOOSE US (Gradient Section) */}
      <div className="py-20 bg-gray-900 relative overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900 to-transparent opacity-50"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          
          <div className="md:w-1/2 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose CampusKart?</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Built specifically for college students, by college students. Experience the safest and most convenient way to trade within your campus community.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {['College-verified community', 'Secure transactions', 'Real-time messaging', 'Event notifications', 'Profile management', 'Mobile-friendly design'].map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-green-400" /> {item}
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl">
               <div className="flex items-start gap-4 mb-6">
                  <div className="bg-purple-500/20 p-3 rounded-lg">
                    <Shield className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Community First</h4>
                    <p className="text-gray-400 text-sm">Every user is verified to ensure a safe environment.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-blue-500/20 p-3 rounded-lg">
                    <ShoppingBag className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Zero Commission</h4>
                    <p className="text-gray-400 text-sm">We don't charge any fees on your transactions.</p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>

      {/* 4. FOOTER */}
      <footer className="bg-black text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ShoppingBag className="w-6 h-6 text-blue-500" />
            <span className="text-xl font-bold text-white">CampusKart</span>
          </div>
          <p className="text-sm mb-6">© 2026 CampusKart. Made with ❤️ for college students.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Contact Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;