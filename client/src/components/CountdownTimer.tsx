import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  hours: number;
  minutes: number;
  seconds: number;
  canClaim: boolean;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  hours: initialHours,
  minutes: initialMinutes,
  seconds: initialSeconds,
  canClaim
}) => {
  const [minutes, setMinutes] = useState(initialHours * 60 + initialMinutes); // total "fake hours"
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(!canClaim);

  // Reset when props change
  useEffect(() => {
    setMinutes(initialHours * 60 + initialMinutes);
    setSeconds(initialSeconds);
    setIsRunning(!canClaim);
  }, [initialHours, initialMinutes, initialSeconds, canClaim]);

  // Countdown logic
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      if (seconds > 0) {
        setSeconds((prev) => prev - 1);
      } else if (minutes > 0) {
        setMinutes((prev) => prev - 1);
        setSeconds(59);
      } else {
        setIsRunning(false);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [minutes, seconds, isRunning]);

  const totalInitialSeconds = (initialHours * 60 + initialMinutes) * 60 + initialSeconds;
  const totalRemainingSeconds = minutes * 60 + seconds;
  const progress = totalInitialSeconds === 0
    ? 100
    : 100 - (totalRemainingSeconds / totalInitialSeconds) * 100;

  const formatTime = (value: number) => value.toString().padStart(2, '0');

  return (
    <div className="relative">
      <div className="h-2 w-full bg-gray-200 rounded-full mb-4 overflow-hidden">
        <motion.div
          className="h-full bg-blue-500"
          style={{ width: `${progress}%` }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex justify-center items-center gap-2 text-3xl font-bold text-gray-800">
        {/* Rename minutes to "hours" */}
        <div className="flex flex-col items-center">
          <motion.span
            key={`m-${minutes}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block w-12 text-center"
          >
            {formatTime(minutes)}
          </motion.span>
          <span className="text-xs text-gray-500 font-normal">hours</span>
        </div>

        <span className="mx-1">:</span>

        {/* Rename seconds to "minutes" */}
        <div className="flex flex-col items-center">
          <motion.span
            key={`s-${seconds}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block w-12 text-center"
          >
            {formatTime(seconds)}
          </motion.span>
          <span className="text-xs text-gray-500 font-normal">minutes</span>
        </div>
      </div>

      {!isRunning && !canClaim && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 rounded-lg">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Refresh
          </button>
        </div>
      )}
    </div>
  );
};

export default CountdownTimer;
