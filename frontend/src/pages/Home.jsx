import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
  Search, Book, Laptop, PenTool, Armchair, Shirt, 
  Dumbbell, Briefcase, MoreHorizontal 
} from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/products')
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Category Definitions
  const categories = [
    { name: 'Books', icon: <Book className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { name: 'Electronics', icon: <Laptop className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
    { name: 'Stationery', icon: <PenTool className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Furniture', icon: <Armchair className="w-6 h-6" />, color: 'bg-orange-100 text-orange-600' },
    { name: 'Clothing', icon: <Shirt className="w-6 h-6" />, color: 'bg-pink-100 text-pink-600' },
    { name: 'Sports', icon: <Dumbbell className="w-6 h-6" />, color: 'bg-green-100 text-green-600' },
    { name: 'Others', icon: <MoreHorizontal className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
  ];

  if (loading) return <div className="text-center mt-20 text-xl font-medium text-gray-500">Loading marketplace...</div>;

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen font-sans">
      
      {/* 1. SEARCH BAR */}
      <div className="bg-white p-3 rounded-xl shadow-sm mb-8 flex items-center border border-gray-200 max-w-2xl mx-auto">
        <Search className="w-5 h-5 text-gray-400 ml-3" />
        <input 
          type="text"
          placeholder="Search for books, calculators, notes..."
          className="flex-1 p-3 focus:outline-none text-gray-700 placeholder-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 2. CATEGORIES GRID */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Explore Categories</h2>
          {selectedCategory !== 'All' && (
            <button 
              onClick={() => setSelectedCategory('All')} 
              className="text-sm text-blue-600 font-medium hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {/* "All" Button */}
          <button
            onClick={() => setSelectedCategory('All')}
            className={`flex flex-col items-center p-4 rounded-2xl border transition-all hover:shadow-md ${
              selectedCategory === 'All' ? 'bg-green-50 border-green-500 ring-1 ring-green-500' : 'bg-white border-gray-100'
            }`}
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-gray-100 text-gray-600">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-gray-700">All</span>
          </button>

          {/* Dynamic Categories */}
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex flex-col items-center p-4 rounded-2xl border transition-all hover:shadow-md ${
                selectedCategory === cat.name ? 'bg-green-50 border-green-500 ring-1 ring-green-500' : 'bg-white border-gray-100'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${cat.color}`}>
                {React.cloneElement(cat.icon, { className: "w-5 h-5" })}
              </div>
              <span className="text-xs font-bold text-gray-700">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. PRODUCTS GRID */}
      <h3 className="text-xl font-bold text-gray-800 mb-6">
        {selectedCategory === 'All' ? 'Fresh Recommendations' : `${selectedCategory} Listings`}
      </h3>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500 mb-2">No items found matching your criteria. 😕</p>
          <button onClick={() => {setSearchTerm(''); setSelectedCategory('All')}} className="text-blue-600 hover:underline">Clear all filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product._id} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col h-full group">
              
              <Link to={`/product/${product._id}`} className="block flex-1">
                
                {/* --- CORRECTED IMAGE AREA --- */}
                <div className="h-48 bg-gray-50 rounded-xl mb-4 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    /* Fallback Emoji */
                    <span className="text-5xl">
                      {product.category === 'Books' ? '📚' : product.category === 'Electronics' ? '💻' : product.category === 'Stationery' ? '✏️' : '📦'}
                    </span>
                  )}
                </div>
                {/* --------------------------- */}

                <span className="inline-block bg-blue-50 text-blue-600 text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wide mb-2">
                  {product.category}
                </span>

                <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition line-clamp-1">
                  {product.title}
                </h3>
                
                <div className="flex justify-between items-end mt-3">
                  <span className="text-xl font-extrabold text-green-600">
                    {product.price === 0 ? "FREE" : `₹${product.price}`}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">
                    {product.condition}
                  </span>
                </div>
              </Link>

              <Link 
                to={`/product/${product._id}`}
                className="mt-4 w-full bg-blue-50 text-blue-600 py-2 rounded-lg font-bold hover:bg-blue-600 hover:text-white transition text-center text-sm"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;