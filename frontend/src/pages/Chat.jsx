import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Send, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Chat = () => {
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [arrivalMessage, setArrivalMessage] = useState(null);
  const socket = useRef();
  const scrollRef = useRef();
  const location = useLocation();

  const userId = localStorage.getItem('userId'); 

  // --- HELPER: GET THE OTHER USER'S NAME ---
  const getChatPartner = (chat) => {
    if (!chat || !chat.members) return "User";
    // Find the member whose ID is NOT my ID
    const partner = chat.members.find(m => m._id !== userId);
    return partner ? partner.name : "User"; 
  };
  // -----------------------------------------

  // 1. Connect to Socket
  useEffect(() => {
    if (userId) {
      socket.current = io();
      socket.current.emit("new-user-add", userId);
      
      socket.current.on("receive-message", (data) => {
        setArrivalMessage({
          senderId: data.senderId,
          text: data.text,
          createdAt: Date.now(),
        });
      });
    }
  }, [userId]);

  // 2. Handle Incoming Messages (Real-time Fix)
  useEffect(() => {
    // Check if the arrival message belongs to the current chat
    // We use .some() because members are now Objects, not strings
    if (
      arrivalMessage && 
      currentChat && 
      currentChat.members.some((member) => member._id === arrivalMessage.senderId)
    ) {
      setMessages((prev) => [...prev, arrivalMessage]);
    }
  }, [arrivalMessage, currentChat]);

  // 3. Fetch User's Chat List
  useEffect(() => {
    const getChats = async () => {
      try {
        const { data } = await axios.get(`/api/chat/${userId}`);
        setChats(data);
      } catch (error) { console.log(error); }
    };
    if (userId) getChats();
  }, [userId]);

  // 4. Handle Redirect from Product Page
  useEffect(() => {
    if (location.state?.chatId && chats.length > 0) {
      const foundChat = chats.find(c => c._id === location.state.chatId);
      if (foundChat) setCurrentChat(foundChat);
    }
  }, [chats, location.state]);

  // 5. Fetch Messages for Selected Chat
  useEffect(() => {
    const getMessages = async () => {
      if (currentChat) {
        try {
          const { data } = await axios.get(`/api/message/${currentChat._id}`);
          setMessages(data);
        } catch (error) { console.log(error); }
      }
    };
    getMessages();
  }, [currentChat]);

  // 6. Send Message (Optimistic Update for Instant UI)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    // A. Create Temporary Message for Instant Display
    const tempMsg = {
      _id: Date.now(), // Temporary ID
      senderId: userId,
      text: newMessage,
      chatId: currentChat._id,
      createdAt: Date.now(),
    };

    // B. Show it immediately (Optimistic Update)
    setMessages((prev) => [...prev, tempMsg]);
    setNewMessage(""); // Clear input instantly

    // Find receiver ID from the member objects
    const receiver = currentChat.members.find((member) => member._id !== userId);
    const receiverId = receiver ? receiver._id : null;

    // C. Emit to Socket Server
    socket.current.emit("send-message", {
      senderId: userId,
      receiverId,
      text: tempMsg.text,
    });

    try {
      // D. Save to Database in Background
      await axios.post("/api/message", {
        senderId: userId,
        text: tempMsg.text,
        chatId: currentChat._id,
      });
      // No need to update 'messages' again, we already did in Step B!
    } catch (error) { console.log("Message failed to send:", error); }
  };

  // 7. Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="h-[calc(100vh-80px)] bg-gray-100 flex p-4 gap-4">
      {/* LEFT: Chat List */}
      <div className="w-1/3 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Chats</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div 
              key={chat._id} 
              onClick={() => setCurrentChat(chat)}
              className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 border-b ${currentChat?._id === chat._id ? 'bg-blue-50' : ''}`}
            >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600"/>
              </div>
              <div>
                <span className="font-bold text-gray-800 capitalize">
                  {getChatPartner(chat)}
                </span>
                <p className="text-xs text-gray-500">Tap to view conversation</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Chat Box */}
      <div className="w-2/3 bg-white rounded-xl shadow-sm flex flex-col">
        {currentChat ? (
          <>
            <div className="p-4 border-b bg-gray-50 rounded-t-xl">
              <span className="font-bold text-lg capitalize">
                Chatting with {getChatPartner(currentChat)}
              </span>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((m) => (
                <div ref={scrollRef} key={m._id} className={`flex ${m.senderId === userId ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-lg max-w-xs ${m.senderId === userId ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => setNewMessage(e.target.value)}
                  value={newMessage}
                />
                <button type="submit" className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;