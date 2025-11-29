function validateAnswer(question, selectedOption, timeTaken, maxTime) {
  const correct = question.correctOptionId === selectedOption;
  
  if (!correct) {
    return { correct: false, pointsAwarded: 0 };
  }

  let pointsAwarded = question.points;

  // Reduce points if answered after time limit
  if (timeTaken > maxTime) {
    pointsAwarded = Math.floor(pointsAwarded * 0.5);
  }

  return { correct: true, pointsAwarded };
}

module.exports = { validateAnswer };