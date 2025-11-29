const express = require('express');
const { protect } = require('../middleware/auth');
const {
  getAllQuizzes,
  getQuizById,
  startAttempt,
  submitAnswer,
  getLeaderboard
} = require('../controllers/quizController');

const router = express.Router();

router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/:id/attempt', protect, startAttempt);
router.post('/:id/attempt/:attemptId/answer', protect, submitAnswer);
router.get('/:id/leaderboard', getLeaderboard);

module.exports = router;