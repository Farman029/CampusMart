// frontend/src/pages/About.jsx
import React from 'react';
import { Heart, Globe, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="bg-green-50 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Empowering the <span className="text-green-600">Student Community</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          CampusMart isn't just a marketplace; it's a movement to reduce waste, save money, and build stronger connections on campus.
        </p>
      </div>

      {/* 2. OUR MISSION */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Sustainability First</h3>
            <p className="text-gray-500">
              Every book or gadget reused is one less item in a landfill. We believe in a circular campus economy.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">For Students, By Students</h3>
            <p className="text-gray-500">
              We understand the struggle of expensive textbooks. Our platform ensures affordability for everyone.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition text-center">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Community Trust</h3>
            <p className="text-gray-500">
              Verified college emails mean you are dealing with real peers, not anonymous strangers.
            </p>
          </div>

        </div>
      </div>

      {/* 3. DEVELOPER STORY */}
      <div className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
             <h2 className="text-3xl font-bold mb-4">Who Built This?</h2>
             <p className="text-gray-300 mb-6 text-lg leading-relaxed">
               Hi, I'm <span className="text-green-400 font-bold">Farman</span>. I built CampusMart as my final year project to solve a real problem I faced: finding affordable notes and gear from seniors.
             </p>
             <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                  <Award className="w-5 h-5 text-yellow-400" /> 
                  <span>MERN Stack Dev</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-400" /> 
                  <span>Open Source</span>
                </div>
             </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* Placeholder for your photo or a cool illustration */}
            <div className="w-64 h-64 bg-gradient-to-tr from-green-400 to-blue-500 rounded-full opacity-80 blur-3xl absolute"></div>
            <div className="relative w-full max-w-sm bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold mb-2">Tech Stack Used</h3>
              <ul className="space-y-2 text-gray-400">
                <li>🚀 React.js & Tailwind CSS</li>
                <li>⚡ Node.js & Express</li>
                <li>🗄️ MongoDB Atlas</li>
                <li>🔐 JWT Authentication</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;