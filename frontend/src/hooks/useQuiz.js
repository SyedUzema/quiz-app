import { useState, useEffect } from 'react';
import { quizAPI } from '../services/api';

export const useQuiz = (quizId) => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (quizId) {
      loadQuiz();
    }
  }, [quizId]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const { data } = await quizAPI.getById(quizId);
      setQuiz(data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  return { quiz, loading, error, refetch: loadQuiz };
};