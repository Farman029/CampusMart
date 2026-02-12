// frontend/src/pages/ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, MessageCircle, Share2, Heart, ShieldCheck } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get current user ID to start the chat
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  // --- NEW: HANDLE CHAT FUNCTION ---
  const handleChat = async () => {
    // 1. Check if user is logged in
    if (!userId) {
      alert("Please login to chat with the seller!");
      navigate('/login');
      return;
    }

    // 2. Prevent chatting with yourself
    if (userId === product.sellerId) {
      alert("You cannot chat with yourself!");
      return;
    }

    try {
      // 3. Create or Get Chat Room
      const res = await axios.post("/api/chat", {
        senderId: userId,
        receiverId: product.sellerId // This must exist in your Product DB
      });
      
      // 4. Redirect to Chat Page with the new Chat ID
      navigate('/chat', { state: { chatId: res.data._id } });

    } catch (err) {
      console.error(err);
      alert("Something went wrong creating the chat.");
    }
  };

  if (loading) return <div className="text-center mt-20 text-gray-500 text-xl">Loading details...</div>;
  if (!product) return <div className="text-center mt-20 text-red-500 text-xl">Product not found 😕</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-blue-600 mb-6 transition font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Feed
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          {/* LEFT: Image Section - UPDATED */}
          <div className="md:w-1/2 bg-gray-100 flex items-center justify-center min-h-[400px] md:min-h-[600px] relative overflow-hidden">
            {product.image ? (
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover" 
              />
            ) : (
              /* Fallback Emoji */
              <span className="text-8xl">
                {product.category === 'Books' ? '📚' : product.category === 'Electronics' ? '💻' : '📦'}
              </span>
            )}
            
            <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-sm cursor-pointer hover:text-red-500 transition">
              <Heart className="w-6 h-6 text-gray-400" />
            </div>
          </div>

          {/* RIGHT: Details Section */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-sm font-bold text-blue-600 uppercase tracking-wide bg-blue-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-2 leading-tight">
                  {product.title}
                </h1>
                <p className="text-gray-400 text-sm">Posted on {new Date(product.createdAt || Date.now()).toLocaleDateString()}</p>
              </div>
              <button className="text-gray-400 hover:text-blue-600 transition">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Price & Condition */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl font-bold text-green-600">
                {product.price === 0 ? "FREE" : `₹${product.price}`}
              </span>
              <div className={`px-3 py-1 rounded-full text-sm font-bold border ${
                product.condition === 'New' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'
              }`}>
                {product.condition}
              </div>
            </div>

            {/* Description Box */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {product.description || "No description provided."}
              </p>
            </div>

            {/* Seller Info / Safety */}
            <div className="mt-auto">
              <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3 mb-6">
                <ShieldCheck className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <p className="text-sm text-blue-800">
                  <strong>Safety Tip:</strong> Keep all conversations inside the app. Avoid sharing personal phone numbers immediately.
                </p>
              </div>

              {/* IN-APP CHAT BUTTON */}
              <button 
                onClick={handleChat}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" />
                Chat with Seller (In-App)
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;