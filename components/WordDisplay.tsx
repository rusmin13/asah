import React from 'react';

interface WordDisplayProps {
  word: string;
}

export const WordDisplay: React.FC<WordDisplayProps> = ({ word }) => {
  return (
    <div className="flex justify-center items-center gap-2 md:gap-3 flex-wrap">
      {word.split('').map((char, index) => (
        <span
          key={index}
          className={`flex items-center justify-center w-10 h-12 md:w-12 md:h-14 text-2xl md:text-3xl font-bold rounded-lg transition-all duration-300
            ${char === '_'
              ? 'bg-slate-700/50 border-b-4 border-slate-600 text-transparent'
              : 'bg-green-500 border-b-4 border-green-400 text-white animate-reveal'
            }`}
        >
          {char === '_' ? ' ' : char}
        </span>
      ))}
      <style>{`
        @keyframes reveal {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-reveal { animation: reveal 0.3s ease-out; }
      `}</style>
    </div>
  );
};