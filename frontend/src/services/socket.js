import io from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(token) {
    this.socket = io(SOCKET_URL, {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinQuiz(quizId, userName) {
    if (this.socket) {
      this.socket.emit('join:quiz', { quizId, userName });
    }
  }

  updateScore(quizId, score, userName) {
    if (this.socket) {
      this.socket.emit('score:update', { quizId, score, userName });
    }
  }

  onLeaderboardUpdate(callback) {
    if (this.socket) {
      this.socket.on('leaderboard:update', callback);
    }
  }

  offLeaderboardUpdate() {
    if (this.socket) {
      this.socket.off('leaderboard:update');
    }
  }

  onUserJoined(callback) {
    if (this.socket) {
      this.socket.on('user:joined', callback);
    }
  }

  onUserLeft(callback) {
    if (this.socket) {
      this.socket.on('user:left', callback);
    }
  }
}

export default new SocketService();