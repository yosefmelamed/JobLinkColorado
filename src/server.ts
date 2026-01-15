import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import dotenv from 'dotenv';
import prisma from './prismaClient';

dotenv.config();
const port = process.env.PORT || 4000;
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  socket.on('join', (room) => socket.join(room));
  socket.on('leave', (room) => socket.leave(room));
  socket.on('message', async (data) => {
    // data: { conversationId, senderId, content }
    const msg = await prisma.message.create({ data: { conversationId: data.conversationId, senderId: data.senderId, content: data.content } });
    io.to(data.conversationId).emit('message', msg);
  });
});

server.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
