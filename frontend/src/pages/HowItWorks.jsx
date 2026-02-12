// frontend/src/pages/HowItWorks.jsx
import React from 'react';
import { UserPlus, Camera, MessageCircle, CheckCircle, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Create an Account",
      desc: "Sign up using your college details. It takes less than 2 minutes.",
      icon: <UserPlus className="w-6 h-6" />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      title: "List or Browse",
      desc: "Seniors upload items with photos. Juniors browse categories to find what they need.",
      icon: <Camera className="w-6 h-6" />,
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 3,
      title: "Connect via WhatsApp",
      desc: "Interested in an item? Click the 'Chat' button to connect directly with the seller.",
      icon: <MessageCircle className="w-6 h-6" />,
      color: "bg-green-100 text-green-600"
    },
    {
      id: 4,
      title: "Meet & Exchange",
      desc: "Meet on campus (Library/Canteen), check the item, and pay cash/UPI directly.",
      icon: <CheckCircle className="w-6 h-6" />,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">How CampusMart Works</h1>
          <p className="text-gray-500 text-lg">Buying and selling on campus has never been this simple.</p>
        </div>

        {/* STEPS TIMELINE */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Icon Bubble */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${step.color} z-10`}>
                {step.icon}
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-gray-900">Step {step.id}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}

        </div>

        {/* SAFETY SECTION */}
        <div className="mt-20 bg-red-50 border border-red-100 p-8 rounded-2xl flex items-start gap-4">
          <ShieldAlert className="w-10 h-10 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-bold text-red-700 mb-2">Safety Guidelines</h3>
            <ul className="list-disc pl-5 text-red-800/80 space-y-2 text-sm">
              <li>Always meet in public areas like the College Canteen, Library, or Main Block.</li>
              <li>Inspect the item thoroughly before paying.</li>
              <li>We do not process payments online. All transactions are peer-to-peer.</li>
              <li>Report suspicious behavior to <a href="mailto:safety@campusmart.com" className="underline font-bold">support</a>.</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/register" className="inline-block bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg hover:-translate-y-1">
            Start Selling Today
          </Link>
        </div>

      </div>
    </div>
  );
};

export default HowItWorks;