import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const Timer = ({ initialTime, onTimeout }) => {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  useEffect(() => {
    setTimeRemaining(initialTime);
    setHasTimedOut(false);
  }, [initialTime]);

  useEffect(() => {
    if (timeRemaining <= 0 && !hasTimedOut) {
      setHasTimedOut(true);
      onTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, onTimeout, hasTimedOut]);

  const getColor = () => {
    const ratio = timeRemaining / initialTime;
    if (ratio > 0.5) return 'text-green-600';
    if (ratio > 0.25) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className={`flex items-center gap-2 text-lg font-bold ${getColor()} transition-colors`}>
      <Clock size={20} />
      <span>{timeRemaining}s</span>
    </div>
  );
};

export default Timer;