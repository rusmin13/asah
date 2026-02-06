import React from 'react';

interface NextWordButtonProps {
  onClick: () => void;
}

export const NextWordButton: React.FC<NextWordButtonProps> = ({ onClick }) => {
  return (
    <div className="mt-4">
      <button
        onClick={onClick}
        className="w-full max-w-sm mx-auto px-6 py-4 bg-green-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
      >
        Kata Berikutnya →
      </button>
    </div>
  );
};