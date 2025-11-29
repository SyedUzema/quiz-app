import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { quizAPI } from '../../services/api';
import { CheckCircle, XCircle, Trophy, Home, TrendingUp } from 'lucide-react';

const Results = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);

  const { score, answers, quiz } = location.state || {};

  useEffect(() => {
    if (!score || !answers || !quiz) {
      navigate('/');
      return;
    }
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const { data } = await quizAPI.getLeaderboard(id);
      setLeaderboard(data);
      
      const rank = data.findIndex(entry => entry.score <= score) + 1;
      setUserRank(rank || data.length + 1);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    }
  };

  if (!score || !answers || !quiz) {
    return null;
  }

  const maxScore = quiz.questions.reduce((sum, q) => sum + q.points, 0);
  const percentage = Math.round((score / maxScore) * 100);
  const correctAnswers = answers.filter(a => a.correct).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center mb-6">
          <div className="mb-6">
            <Trophy className="mx-auto text-yellow-500" size={64} />
          </div>
          
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
          
          <div className="text-6xl font-bold text-indigo-600 mb-2">
            {score} / {maxScore}
          </div>
          
          <p className="text-2xl text-gray-600 mb-4">{percentage}% Correct</p>
          
          <div className="flex items-center justify-center gap-8 text-lg text-gray-600 mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-500" size={24} />
              <span>{correctAnswers} Correct</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="text-red-500" size={24} />
              <span>{answers.length - correctAnswers} Incorrect</span>
            </div>
          </div>

          {userRank && (
            <div className="inline-flex items-center gap-2 bg-indigo-100 px-6 py-3 rounded-full">
              <TrendingUp className="text-indigo-600" size={20} />
              <span className="text-lg font-semibold text-indigo-600">
                Rank #{userRank} on Leaderboard
              </span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Answers</h3>
          <div className="space-y-4">
            {quiz.questions.map((question, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer?.correct;
              const selectedOption = question.options.find(
                o => o.id === userAnswer?.selectedOptionId
              );
              const correctOption = question.options.find(
                o => o.id === question.correctOptionId
              );
              
              return (
                <div
                  key={question._id}
                  className={`border-2 rounded-lg p-4 ${
                    isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={24} />
                    ) : (
                      <XCircle className="text-red-500 flex-shrink-0 mt-1" size={24} />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 mb-2">
                        {idx + 1}. {question.text}
                      </p>
                      
                      {userAnswer?.selectedOptionId ? (
                        <>
                          <p className={`text-sm mb-1 ${
                            isCorrect ? 'text-green-700' : 'text-red-700'
                          }`}>
                            Your answer: <span className="font-medium">{selectedOption?.text}</span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-green-700">
                              Correct answer: <span className="font-medium">{correctOption?.text}</span>
                            </p>
                          )}
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-red-700 mb-1">
                            Your answer: <span className="font-medium">Time's up - No answer</span>
                          </p>
                          <p className="text-sm text-green-700">
                            Correct answer: <span className="font-medium">{correctOption?.text}</span>
                          </p>
                        </>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-700">
                        {userAnswer?.pointsAwarded || 0} / {question.points}
                      </span>
                      <p className="text-xs text-gray-500">points</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {leaderboard.length > 0 && (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Trophy className="text-yellow-500" />
              Top Players
            </h3>
            <div className="space-y-2">
              {leaderboard.slice(0, 5).map((entry) => (
                <div
                  key={entry.rank}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-bold ${
                      entry.rank <= 3 ? 'text-yellow-600' : 'text-gray-700'
                    }`}>
                      #{entry.rank}
                    </span>
                    <span className="text-gray-600">{entry.userName}</span>
                  </div>
                  <span className="font-semibold text-indigo-600">{entry.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => navigate('/')}
          className="w-full bg-indigo-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
        >
          <Home size={24} />
          Back to Quizzes
        </button>
      </div>
    </div>
  );
};

export default Results;