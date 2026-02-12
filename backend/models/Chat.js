const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
  members: [{
    type: mongoose.Schema.Types.ObjectId, // Defines this as a MongoDB ID
    ref: 'User',                          // Connects it to the 'User' model
    required: true
  }], 
}, { timestamps: true });

module.exports = mongoose.model('Chat', ChatSchema);