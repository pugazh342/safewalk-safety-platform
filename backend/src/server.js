import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import requestRoutes from './routes/requestRoutes.js'; 

// --- NEW: Import the Webhook Utilities ---
import { sendDiscordSOS } from './utils/discordAlert.js';
import { sendEmailSOS } from './utils/emailAlert.js';

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors()); // Allows the Vite frontend to communicate with this backend
app.use(express.json()); // Parses incoming JSON payloads

// API Routes
app.use('/api/requests', requestRoutes); 

// Basic Health Check Route (Good for testing deployment status)
app.get('/api/health', (req, res) => {
  res.json({ status: "success", message: "SafeWalk API is running smoothly." });
});

// Initialize Socket.IO Real-Time Engine
const io = new Server(server, {
  cors: {
    origin: "*", // Note: Lock this down to your Vercel URL before final deployment
    methods: ["GET", "POST"]
  }
});

// Socket.IO Connection Logic
io.on('connection', (socket) => {
  console.log(`⚡ Client connected: ${socket.id}`);

  // 1. Join a specific active journey room
  // Both the user and the volunteer emit this when a request is accepted
  socket.on('join_active_request', (requestId) => {
    socket.join(requestId);
    console.log(`Client joined active request room: ${requestId}`);
  });

  // 2. Live Location Pings
  // Volunteer's phone sends this continuously during an active walk
  socket.on('location_ping', (data) => {
    // data = { requestId, lat, lng }
    // Broadcast immediately to the user waiting in that same room
    socket.to(data.requestId).emit('location_update', {
      lat: data.lat,
      lng: data.lng
    });
  });

  // 3. Admin Dashboard Room
  // Admin connects here to receive system-wide alerts
  socket.on('join_admin_dashboard', () => {
    socket.join('admin_dashboard');
    console.log(`Admin dashboard connected: ${socket.id}`);
  });

  // 4. Real-time SOS Trigger (UPDATED)
  socket.on('trigger_sos', async (data) => {
    // data = { userId, requestId, lat, lng }
    console.log(`🚨 SOS TRIGGERED FOR REQUEST: ${data.requestId}`);
    
    // Instantly flash this on the admin dashboard room
    socket.to('admin_dashboard').emit('emergency_sos_received', data);
    
    // --- NEW: Fire external alerts asynchronously ---
    // We don't use 'await' here so the socket event finishes instantly for the frontend
    sendDiscordSOS(data.userId, data.lat, data.lng);
    sendEmailSOS(data.userId, data.lat, data.lng);
  });

  // Handle client disconnects gracefully
  socket.on('disconnect', () => {
    console.log(`🔴 Client disconnected: ${socket.id}`);
  });
});

// Start the Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});