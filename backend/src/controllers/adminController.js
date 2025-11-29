const Quiz = require('../models/Quiz');

exports.createQuiz = async (req, res) => {
  try {
    const { title, description, timePerQuestion, questions } = req.body;

    if (!questions || questions.length < 1) {
      return res.status(400).json({ message: 'At least one question required' });
    }

    for (const question of questions) {
      if (!question.options || question.options.length < 2) {
        return res.status(400).json({ 
          message: 'Each question must have at least 2 options' 
        });
      }
      
      const correctExists = question.options.some(
        opt => opt.id === question.correctOptionId
      );
      
      if (!correctExists) {
        return res.status(400).json({ 
          message: 'Correct option must be one of the provided options' 
        });
      }
    }

    const quiz = await Quiz.create({
      title,
      description,
      timePerQuestion,
      questions,
      createdBy: req.user._id
    });

    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({ message: 'Quiz deactivated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};