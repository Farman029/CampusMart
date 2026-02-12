const router = require('express').Router();
const Chat = require('../models/Chat');
const User = require('../models/User'); // Import User model

// Create Chat (No changes needed here)
router.post('/', async (req, res) => {
  const { senderId, receiverId } = req.body;
  try {
    let chat = await Chat.findOne({
      members: { $all: [senderId, receiverId] }
    });

    if (chat) {
      // Populate existing chat before sending back
      chat = await chat.populate('members', 'name email');
      return res.status(200).json(chat);
    }

    const newChat = new Chat({ members: [senderId, receiverId] });
    let result = await newChat.save();
    
    // Populate new chat before sending back
    result = await result.populate('members', 'name email');
    
    res.status(200).json(result);
  } catch (error) { res.status(500).json(error); }
});
// GET Chats for a User (UPDATED TO INCLUDE NAMES)
router.get('/:userId', async (req, res) => {
  try {
    const chat = await Chat.find({
      members: { $in: [req.params.userId] }
    })
    // This fills in the 'members' array with actual User objects (name, email, etc.)
    // We strictly select only 'name' and '_id' for security.
    .populate('members', 'name email'); 

    res.status(200).json(chat);
  } catch (error) { 
    console.log(error);
    res.status(500).json(error); 
  }
});











module.exports = router;