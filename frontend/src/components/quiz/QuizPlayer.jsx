import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quizAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import socketService from '../../services/socket';
import QuestionCard from './QuestionCard';
import Leaderboard from './Leaderboard';
import Timer from '../common/Timer';
import ProgressBar from '../common/ProgressBar';
import { Trophy, ArrowLeft } from 'lucide-react';

const QuizPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [quiz, setQuiz] = useState(null);
  const [attemptId, setAttemptId] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadQuizAndStart();
    socketService.joinQuiz(id, user.name);
    
    return () => {
      socketService.offLeaderboardUpdate();
    };
  }, [id]);

  const loadQuizAndStart = async () => {
    try {
      const [quizRes, attemptRes] = await Promise.all([
        quizAPI.getById(id),
        quizAPI.startAttempt(id)
      ]);
      
      setQuiz(quizRes.data);
      setAttemptId(attemptRes.data.attemptId);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load quiz:', error);
      navigate('/');
    }
  };

  const handleAnswer = async (selectedOption, timeTaken) => {
    if (submitting) return;
    
    const currentQuestion = quiz.questions[currentQuestionIndex];
    setSubmitting(true);
    
    try {
      const { data } = await quizAPI.submitAnswer(id, attemptId, {
        questionId: currentQuestion._id,
        selectedOption,
        timeTaken
      });

      const newAnswer = {
        questionId: currentQuestion._id,
        selectedOptionId: selectedOption,
        correct: data.correct,
        pointsAwarded: data.pointsAwarded
      };

      setAnswers([...answers, newAnswer]);
      setUserScore(data.totalScore);
      socketService.updateScore(id, data.totalScore, user.name);

      if (data.completed) {
        navigate(`/quiz/${id}/results`, { 
          state: { 
            score: data.totalScore, 
            answers: [...answers, newAnswer],
            quiz 
          }
        });
      } else {
        setTimeout(() => {
          setCurrentQuestionIndex(prev => prev + 1);
          setSubmitting(false);
        }, 1000);
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
      setSubmitting(false);
    }
  };

  const handleTimeout = () => {
    handleAnswer(null, quiz.timePerQuestion);
  };

  if (loading || !quiz) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-xl text-gray-600">Loading quiz...</div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-800"
                title="Back to quizzes"
              >
                <ArrowLeft size={24} />
              </button>
              <h2 className="text-2xl font-bold text-gray-800">{quiz.title}</h2>
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold text-indigo-600">
              <Trophy size={24} />
              <span>{userScore} pts</span>
            </div>
          </div>

          <ProgressBar progress={progress} />

          <div className="flex items-center justify-between text-sm text-gray-600 mt-4">
            <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
            <Timer 
              initialTime={quiz.timePerQuestion} 
              onTimeout={handleTimeout}
              key={currentQuestionIndex}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <QuestionCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              disabled={submitting}
            />
          </div>

          <div className="lg:col-span-1">
            <Leaderboard quizId={id} currentScore={userScore} currentUser={user.name} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPlayer;