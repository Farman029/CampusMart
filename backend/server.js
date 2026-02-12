const path = require('path'); 
require('dotenv').config();   
const express = require('express');
const cors = require('cors');
const http = require('http');           
const { Server } = require('socket.io'); 
const connectDB = require('./config/db');

// Import Routes
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');       
const messageRoutes = require('./routes/messageRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Connect DB
connectDB();

// 2. Global Middleware (CORS Fixed for Production)
app.use(cors({
  origin: "*",  // <--- ALLOW ALL ORIGINS (Fixes deployment issues)
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "x-auth-token"]
}));
app.use(express.json());

// 3. Create HTTP Server for Socket.io
const server = http.createServer(app); 
const io = new Server(server, {
  cors: {
    origin: "*", // <--- ALLOW SOCKETS FROM ANYWHERE (Fixes connection errors)
    methods: ["GET", "POST"]
  }
});

// 4. Mount API Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);       
app.use('/api/message', messageRoutes); 

// 5. Socket Logic
let activeUsers = [];

io.on('connection', (socket) => {
  console.log('Socket Connected:', socket.id);

  socket.on('new-user-add', (newUserId) => {
    if (!activeUsers.some((user) => user.userId === newUserId)) {
      activeUsers.push({ userId: newUserId, socketId: socket.id });
    }
    console.log("Connected Users:", activeUsers);
    io.emit('get-users', activeUsers);
  });

  socket.on('send-message', (data) => {
    const { receiverId } = data;
    const user = activeUsers.find((user) => user.userId === receiverId);
    console.log("Sending message to:", receiverId);
    if (user) {
      io.to(user.socketId).emit('receive-message', data);
    }
  });

  socket.on('disconnect', () => {
    activeUsers = activeUsers.filter((user) => user.socketId !== socket.id);
    console.log("User Disconnected", activeUsers);
    io.emit('get-users', activeUsers);
  });
});

// --------------------------DEPLOYMENT LOGIC------------------------------
const __dirname1 = path.resolve();

if (process.env.NODE_ENV === "production") {
  // A. Serve static files from the frontend build directory
  app.use(express.static(path.join(__dirname1, "/frontend/dist")));

  // B. Serve index.html for any unknown routes (React Router fix)
app.get(/(.*)/, (req, res) => {
    res.sendFile(path.resolve(__dirname1, "frontend", "dist", "index.html"));
  });
} else {
  // C. Local Development Route
  app.get("/", (req, res) => {
    res.send("API is running Successfully (Dev Mode)");
  });
}
// ------------------------------------------------------------------------

// 6. Start Server
server.listen(PORT, () => {
  console.log(`🚀 Server + Socket running on port ${PORT}`);
});