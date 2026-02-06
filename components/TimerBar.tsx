import React from 'react';

interface TimerBarProps {
  timeLeft: number;
  maxTime: number;
}

export const TimerBar: React.FC<TimerBarProps> = ({ timeLeft, maxTime }) => {
  const percentage = (timeLeft / maxTime) * 100;

  let barColorClass = 'bg-gradient-to-r from-sky-500 to-cyan-400';
  if (percentage < 50) {
    barColorClass = 'bg-gradient-to-r from-yellow-500 to-orange-400';
  }
  if (percentage < 25) {
    barColorClass = 'bg-gradient-to-r from-red-600 to-rose-500';
  }

  return (
    <div className="w-full my-4">
      <div className="flex justify-between items-center mb-1 text-sm font-mono text-slate-300">
        <span>Waktu</span>
        <span>{timeLeft}s</span>
      </div>
      <div className="w-full bg-slate-700/50 rounded-full h-4 border border-white/10 overflow-hidden shadow-inner">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-linear ${barColorClass}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={timeLeft}
          aria-valuemin={0}
          aria-valuemax={maxTime}
        />
      </div>
    </div>
  );
};
