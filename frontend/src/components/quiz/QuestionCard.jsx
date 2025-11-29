import React, { useState, useEffect } from 'react';

const QuestionCard = ({ question, onAnswer, disabled }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [startTime] = useState(Date.now());

  const handleSelect = (optionId) => {
    if (selectedOption || disabled) return;
    
    setSelectedOption(optionId);
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    onAnswer(optionId, timeTaken);
  };

  useEffect(() => {
    setSelectedOption(null);
  }, [question]);

  return (
    <div className="bg-white rounded-lg shadow-xl p-8">
      <h3 className="text-2xl font-semibold text-gray-800 mb-6">{question.text}</h3>

      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option.id)}
            disabled={selectedOption !== null || disabled}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedOption === option.id
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-200 hover:border-indigo-400 hover:bg-indigo-50'
            } disabled:cursor-not-allowed`}
          >
            <span className="font-medium text-gray-700">{option.text}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 text-sm text-gray-500">
        Points: {question.points}
      </div>
    </div>
  );
};

export default QuestionCard;