const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  condition: { type: String, default: 'Used' },
  
  // --- SINGLE IMAGE STRING ---
  image: { 
    type: String, 
    // This is a generic placeholder image. You can change this to your own link later.
    default: "https://res.cloudinary.com/dhwxkp9nt/image/upload/v1770879156/aaan4kxcudfd7uql5gad.jpg"
  },

  sellerContact: { 
    type: String, 
    required: true, 
    match: [/^[0-9]{10}$/, 'Phone number must be exactly 10 digits'], 
  },

  sellerId: { type: String, required: true }, 
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', ProductSchema);