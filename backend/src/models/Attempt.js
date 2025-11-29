const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  answers: [{
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    selectedOptionId: {
      type: String,
      required: true
    },
    correct: {
      type: Boolean,
      required: true
    },
    pointsAwarded: {
      type: Number,
      required: true
    },
    timeTaken: {
      type: Number,
      required: true
    }
  }],
  score: {
    type: Number,
    required: true,
    default: 0
  },
  maxScore: {
    type: Number,
    required: true
  },
  startedAt: {
    type: Date,
    required: true
  },
  finishedAt: {
    type: Date
  }
});

attemptSchema.index({ quizId: 1, score: -1 });
attemptSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Attempt', attemptSchema);