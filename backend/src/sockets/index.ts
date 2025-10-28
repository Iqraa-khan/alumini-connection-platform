import { Server } from 'socket.io';
import type { Server as HttpServer } from 'http';

export function initSocketIo(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });

  io.on('connection', (socket) => {
    // Placeholder namespaces/rooms for future messaging features
    socket.on('joinRoom', (roomId: string) => {
      socket.join(roomId);
    });

    socket.on('message', ({ roomId, message }) => {
      io.to(roomId).emit('message', { message, userId: socket.id, at: Date.now() });
    });
  });

  return io;
}
