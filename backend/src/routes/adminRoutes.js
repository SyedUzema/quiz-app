const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { createQuiz, updateQuiz, deleteQuiz } = require('../controllers/adminController');

const router = express.Router();

router.use(protect);
router.use(admin);

router.post('/quizzes', createQuiz);
router.put('/quizzes/:id', updateQuiz);
router.delete('/quizzes/:id', deleteQuiz);

module.exports = router;