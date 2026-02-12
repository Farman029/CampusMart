import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Upload, DollarSign, Tag, FileText, Loader, Image as ImageIcon } from 'lucide-react';

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null); // Stores the single file
  const [previewUrl, setPreviewUrl] = useState(null); // For showing the user what they picked

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Others',
    condition: 'Used',
    sellerContact: '', 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Phone validation
    if (name === "sellerContact") {
      const numericValue = value.replace(/[^0-9]/g, "");
      if (numericValue.length <= 10) setFormData({ ...formData, [name]: numericValue });
      return; 
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];


    if (file) {
// 1. Validation: Check if file is > 5MB
      // 5MB = 5 * 1024 * 1024 bytes
      if (file.size > 5 * 1024 * 1024) {
        alert("File size is too large! Please upload an image smaller than 5MB.");
        // Clear the input so they can try again
        e.target.value = ""; 
        return;
      }


// 2. If size is okay, save it to state
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Create a local preview
    }
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userId = localStorage.getItem('userId');
    if (!userId) {
       alert("Please log in first!");
       setLoading(false);
       return;
    }

    try {
      let uploadedImageUrl = "";

      // 1. Upload to Cloudinary
      if (imageFile) {
        const imageFormData = new FormData();
        imageFormData.append("file", imageFile);
        imageFormData.append("upload_preset", "campusmart_upload"); 
        // ❌ REMOVED: imageFormData.append("cloud_name", "dhwxkp9nt"); (Don't send this in body)

        console.log("Starting upload..."); // Debug log

        const cloudRes = await axios.post(
          "https://api.cloudinary.com/v1_1/dhwxkp9nt/image/upload", 
          imageFormData
        );
        
        uploadedImageUrl = cloudRes.data.secure_url;
        console.log("Upload success:", uploadedImageUrl);
      }

      // 2. Prepare Data 
      const productPayload = {
        ...formData,
        image: uploadedImageUrl, 
        sellerId: userId,
      };

      // 3. Send to Backend
      await axios.post('/api/products', productPayload, {
        headers: { 'x-auth-token': localStorage.getItem('token') } 
      });

      alert('Product listed successfully!');
      navigate('/'); 

    } catch (err) {
      console.error("FULL ERROR:", err);
      
      // --- BETTER ERROR MESSAGE ---
      if (err.response && err.response.data && err.response.data.error) {
        // This prints the EXACT reason from Cloudinary
        alert(`Cloudinary Error: ${err.response.data.error.message}`);
      } else {
        alert('Failed to upload. Check the console for details.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 flex justify-center">
      <div className="max-w-2xl w-full bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Sell an Item</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Item Title</label>
            <input 
              type="text" name="title" value={formData.title} onChange={handleChange} required 
              className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g. Engineering Mathematics Book" 
            />
          </div>

          {/* SINGLE IMAGE UPLOAD */}
          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2">Product Image</label>
             
             {/* If we have a preview, show it */}
             {previewUrl ? (
               <div className="relative w-full h-64 bg-gray-100 rounded-xl overflow-hidden mb-4">
                 <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                 <button 
                   type="button"
                   onClick={() => { setImageFile(null); setPreviewUrl(null); }}
                   className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm"
                 >
                   Change Image
                 </button>
               </div>
             ) : (
               /* Upload Box */
               <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon className="w-8 h-8 mb-2 text-gray-500" />
                      <p className="mb-2 text-sm text-gray-500">Click to upload image</p>
                  </div>
                  <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
               </label>
             )}
          </div>

          {/* Category & Condition Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
              <div className="relative">
                <Tag className="absolute top-4 left-4 w-5 h-5 text-gray-400" />
                <select name="category" value={formData.category} onChange={handleChange}
                  className="w-full p-4 pl-12 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                  <option value="Others">Select Category</option>
                  <option value="Books">Books</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Stationery">Stationery</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Sports">Sports</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Condition</label>
              <select name="condition" value={formData.condition} onChange={handleChange}
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                <option value="Used">Used</option>
                <option value="Like New">Like New</option>
                <option value="New">Brand New</option>
              </select>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Price (₹)</label>
            <div className="relative">
              <DollarSign className="absolute top-4 left-4 w-5 h-5 text-gray-400" />
              <input type="number" name="price" value={formData.price} onChange={handleChange} required 
                className="w-full p-4 pl-12 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="500" 
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
            <div className="relative">
              <FileText className="absolute top-4 left-4 w-5 h-5 text-gray-400" />
              <textarea name="description" value={formData.description} onChange={handleChange} rows="4"
                className="w-full p-4 pl-12 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Describe your item..." 
              ></textarea>
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">WhatsApp Number</label>
            <input type="tel" name="sellerContact" value={formData.sellerContact} onChange={handleChange} maxLength="10" required
              className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="9876543210" 
            />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition flex justify-center items-center gap-2">
            {loading ? <Loader className="animate-spin" /> : <Upload className="w-5 h-5" />}
            {loading ? "Uploading..." : "List Item Now"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;