import React from 'react';

interface FeedbackProps {
  isCorrect: boolean | null;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const Feedback: React.FC<FeedbackProps> = ({ isCorrect }) => {
  if (isCorrect === null) {
    return null;
  }

  return (
    <div
      className={`flex items-center justify-center p-3 mt-4 rounded-lg font-semibold transition-all duration-300
        ${isCorrect ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}
      role="alert"
    >
      {isCorrect ? <CheckIcon /> : <XIcon />}
      <span>{isCorrect ? 'Hebat, jawabanmu benar!' : 'Coba lagi, kamu pasti bisa!'}</span>
    </div>
  );
};