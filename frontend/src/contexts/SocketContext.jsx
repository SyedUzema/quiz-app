import React, { createContext, useContext, useEffect, useState } from 'react';
import socketService from '../services/socket';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const { token } = useAuth();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (token) {
      const socket = socketService.connect(token);
      
      socket.on('connect', () => {
        setIsConnected(true);
      });

      socket.on('disconnect', () => {
        setIsConnected(false);
      });

      return () => {
        socketService.disconnect();
      };
    }
  }, [token]);

  const value = {
    isConnected,
    joinQuiz: socketService.joinQuiz.bind(socketService),
    updateScore: socketService.updateScore.bind(socketService),
    onLeaderboardUpdate: socketService.onLeaderboardUpdate.bind(socketService),
    offLeaderboardUpdate: socketService.offLeaderboardUpdate.bind(socketService),
  };

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};