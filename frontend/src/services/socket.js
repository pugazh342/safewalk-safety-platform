import { io } from 'socket.io-client';

// Connects to the Express server running in your other terminal
const SOCKET_URL = 'http://localhost:5000';

export const socket = io(SOCKET_URL, {
  autoConnect: true,
  reconnection: true,
});

export const joinActiveRequest = (requestId) => {
  socket.emit('join_active_request', requestId);
};

export const triggerEmergencySOS = (data) => {
  socket.emit('trigger_sos', data);
};