const Quiz = require('../models/Quiz');
const Attempt = require('../models/Attempt');
const { validateAnswer } = require('../utils/scoring');

exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ isActive: true })
      .select('title description timePerQuestion createdAt')
      .lean();

    const quizzesWithStats = await Promise.all(
      quizzes.map(async (quiz) => {
        const questionCount = await Quiz.findById(quiz._id).select('questions');
        const attemptCount = await Attempt.countDocuments({ quizId: quiz._id });
        
        return {
          ...quiz,
          questionCount: questionCount.questions.length,
          attemptCount
        };
      })
    );

    res.json(quizzesWithStats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz || !quiz.isActive) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const publicQuiz = {
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      timePerQuestion: quiz.timePerQuestion,
      questions: quiz.getPublicQuestions()
    };

    res.json(publicQuiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.startAttempt = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz || !quiz.isActive) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const maxScore = quiz.questions.reduce((sum, q) => sum + q.points, 0);

    const attempt = await Attempt.create({
      userId: req.user._id,
      quizId: quiz._id,
      userName: req.user.name,
      answers: [],
      score: 0,
      maxScore,
      startedAt: new Date()
    });

    res.status(201).json({
      attemptId: attempt._id,
      startedAt: attempt.startedAt,
      timePerQuestion: quiz.timePerQuestion
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitAnswer = async (req, res) => {
  try {
    const { questionId, selectedOption, timeTaken } = req.body;
    const { id: quizId, attemptId } = req.params;

    const [quiz, attempt] = await Promise.all([
      Quiz.findById(quizId),
      Attempt.findById(attemptId)
    ]);

    if (!quiz || !attempt) {
      return res.status(404).json({ message: 'Quiz or attempt not found' });
    }

    if (attempt.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const alreadyAnswered = attempt.answers.some(
      a => a.questionId.toString() === questionId
    );
    
    if (alreadyAnswered) {
      return res.status(400).json({ message: 'Question already answered' });
    }

    const question = quiz.questions.id(questionId);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const { correct, pointsAwarded } = validateAnswer(
      question,
      selectedOption,
      timeTaken,
      quiz.timePerQuestion
    );

    attempt.answers.push({
      questionId,
      selectedOptionId: selectedOption,
      correct,
      pointsAwarded,
      timeTaken
    });

    attempt.score += pointsAwarded;

    if (attempt.answers.length === quiz.questions.length) {
      attempt.finishedAt = new Date();
    }

    await attempt.save();

    req.io.to(`quiz:${quizId}`).emit('leaderboard:update', {
      userName: req.user.name,
      score: attempt.score,
      timestamp: Date.now()
    });

    res.json({
      correct,
      pointsAwarded,
      totalScore: attempt.score,
      completed: attempt.answers.length === quiz.questions.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const quizId = req.params.id;
    
    const topAttempts = await Attempt.find({ 
      quizId, 
      finishedAt: { $exists: true } 
    })
      .sort({ score: -1, finishedAt: 1 })
      .limit(50)
      .select('userName score finishedAt')
      .lean();

    const leaderboard = topAttempts.map((attempt, index) => ({
      rank: index + 1,
      userName: attempt.userName,
      score: attempt.score,
      completedAt: attempt.finishedAt
    }));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};