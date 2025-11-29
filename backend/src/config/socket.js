const socketIO = require('socket.io');
const jwt = require('jsonwebtoken');

const initializeSocket = (server) => {
  const io = socketIO(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true,
    },
    pingTimeout: 60000,
  });

  const quizRooms = new Map();

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next();
    }
    
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      socket.userName = decoded.name;
      next();
    } catch (error) {
      next();
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('join:quiz', ({ quizId, userName }) => {
      socket.join(`quiz:${quizId}`);
      socket.currentQuiz = quizId;
      socket.displayName = userName || socket.userName || 'Anonymous';
      
      if (!quizRooms.has(quizId)) {
        quizRooms.set(quizId, new Set());
      }
      quizRooms.get(quizId).add(socket.id);
      
      io.to(`quiz:${quizId}`).emit('user:joined', {
        userName: socket.displayName,
        participantCount: quizRooms.get(quizId).size
      });
    });

    socket.on('score:update', ({ quizId, score, userName }) => {
      io.to(`quiz:${quizId}`).emit('leaderboard:update', {
        userName: userName || socket.displayName,
        score,
        timestamp: Date.now()
      });
    });

    socket.on('disconnect', () => {
      if (socket.currentQuiz && quizRooms.has(socket.currentQuiz)) {
        quizRooms.get(socket.currentQuiz).delete(socket.id);
        io.to(`quiz:${socket.currentQuiz}`).emit('user:left', {
          userName: socket.displayName,
          participantCount: quizRooms.get(socket.currentQuiz).size
        });
      }
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  return io;
};

module.exports = initializeSocket;