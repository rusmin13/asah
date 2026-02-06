import React from 'react';

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


interface GameTimerDisplayProps {
  timeLeftInSeconds: number;
}

export const GameTimerDisplay: React.FC<GameTimerDisplayProps> = ({ timeLeftInSeconds }) => {
  const minutes = Math.floor(timeLeftInSeconds / 60);
  const seconds = timeLeftInSeconds % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="inline-flex items-center text-2xl font-bold bg-sky-900/50 border border-sky-700 px-4 py-2 rounded-full">
      <ClockIcon />
      <span className="text-sky-300 tabular-nums">{formattedTime}</span>
    </div>
  );
};
