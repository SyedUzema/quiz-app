const { validateAnswer } = require('../src/utils/scoring');

describe('Scoring Utility', () => {
  const sampleQuestion = {
    text: 'Sample question',
    options: [
      { id: 'a', text: 'Option A' },
      { id: 'b', text: 'Option B' }
    ],
    correctOptionId: 'a',
    points: 10
  };

  test('awards full points for correct answer within time', () => {
    const result = validateAnswer(sampleQuestion, 'a', 20, 30);
    expect(result.correct).toBe(true);
    expect(result.pointsAwarded).toBe(10);
  });

  test('awards zero points for incorrect answer', () => {
    const result = validateAnswer(sampleQuestion, 'b', 20, 30);
    expect(result.correct).toBe(false);
    expect(result.pointsAwarded).toBe(0);
  });

  test('awards reduced points for correct answer over time', () => {
    const result = validateAnswer(sampleQuestion, 'a', 35, 30);
    expect(result.correct).toBe(true);
    expect(result.pointsAwarded).toBe(5);
  });

  test('handles null selected option', () => {
    const result = validateAnswer(sampleQuestion, null, 20, 30);
    expect(result.correct).toBe(false);
    expect(result.pointsAwarded).toBe(0);
  });

  test('handles undefined selected option', () => {
    const result = validateAnswer(sampleQuestion, undefined, 20, 30);
    expect(result.correct).toBe(false);
    expect(result.pointsAwarded).toBe(0);
  });
});