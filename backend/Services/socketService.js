let ioInstance = null;

const onlineUsers = new Map();

export const initializeSocket = (io) => {
  ioInstance = io;

  io.on('connection', (socket) => {
    socket.on('user:online', (userId) => {
      if (!userId) {
        return;
      }

      onlineUsers.set(userId, socket.id);
      socket.join(`user:${userId}`);
    });

    socket.on('disconnect', () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }
    });
  });
};

export const emitNotification = (recipientId, payload) => {
  if (!ioInstance || !recipientId) {
    return;
  }

  ioInstance.to(`user:${recipientId}`).emit('notification:new', {
    ...payload,
    createdAt: new Date().toISOString(),
  });
};

export const getOnlineUsers = () => Array.from(onlineUsers.keys());
