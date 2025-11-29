import React, { useState, useEffect } from 'react';
import { quizAPI } from '../../services/api';
import socketService from '../../services/socket';
import { Trophy, Medal } from 'lucide-react';

const Leaderboard = ({ quizId, currentScore, currentUser }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
    
    socketService.onLeaderboardUpdate(() => {
      loadLeaderboard();
    });

    return () => {
      socketService.offLeaderboardUpdate();
    };
  }, [quizId]);

  const loadLeaderboard = async () => {
    try {
      const { data } = await quizAPI.getLeaderboard(quizId);
      setLeaderboard(data);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="text-yellow-500" size={20} />;
    if (rank === 2) return <Medal className="text-gray-400" size={20} />;
    if (rank === 3) return <Medal className="text-orange-600" size={20} />;
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Trophy className="text-yellow-500" />
        Live Leaderboard
      </h3>

      {loading ? (
        <div className="text-center py-4 text-gray-500">Loading...</div>
      ) : leaderboard.length === 0 ? (
        <div className="text-center py-4 text-gray-500">No entries yet</div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
          {leaderboard.slice(0, 10).map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between p-3 rounded transition-colors ${
                entry.userName === currentUser
                  ? 'bg-indigo-100 border-2 border-indigo-500'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                {getRankIcon(entry.rank) || (
                  <span className="font-bold text-gray-700 w-5">#{entry.rank}</span>
                )}
                <span className="text-gray-600 truncate max-w-[120px]">
                  {entry.userName}
                  {entry.userName === currentUser && ' (You)'}
                </span>
              </div>
              <span className="font-semibold text-indigo-600">{entry.score}</span>
            </div>
          ))}
        </div>
      )}

      {currentScore > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Your Score:</span>
            <span className="font-bold text-indigo-600">{currentScore}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;