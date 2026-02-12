const router = require('express').Router();
const Message = require('../models/Message');

router.post('/', async (req, res) => {
  const newMessage = new Message(req.body);
  try {
    const savedMessage = await newMessage.save();
    res.status(200).json(savedMessage);
  } catch (error) { res.status(500).json(error); }
});

router.get('/:chatId', async (req, res) => {
  try {
    const result = await Message.find({ chatId: req.params.chatId });
    res.status(200).json(result);
  } catch (error) { res.status(500).json(error); }
});

module.exports = router;