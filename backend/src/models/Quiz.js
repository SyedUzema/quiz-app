const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  timePerQuestion: {
    type: Number,
    required: true,
    min: 10,
    max: 300
  },
  questions: [{
    text: {
      type: String,
      required: true
    },
    options: [{
      id: { type: String, required: true },
      text: { type: String, required: true }
    }],
    correctOptionId: {
      type: String,
      required: true
    },
    points: {
      type: Number,
      required: true,
      default: 10
    }
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

quizSchema.methods.getPublicQuestions = function() {
  return this.questions.map(q => ({
    _id: q._id,
    text: q.text,
    options: q.options.map(opt => ({ id: opt.id, text: opt.text })),
    points: q.points
  }));
};

module.exports = mongoose.model('Quiz', quizSchema);