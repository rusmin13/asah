import React from 'react';

interface GuessFormProps {
  guess: string;
  onGuessChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isCorrect: boolean | null;
}

export const GuessForm: React.FC<GuessFormProps> = ({ guess, onGuessChange, onSubmit, isCorrect }) => {
  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4 w-full max-w-sm mx-auto">
      <input
        type="text"
        value={guess}
        onChange={onGuessChange}
        placeholder="Ketik jawabanmu..."
        className={`w-full text-center text-lg px-4 py-3 border-2 rounded-lg shadow-inner focus:outline-none focus:ring-2 transition-colors duration-200 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400
            ${isCorrect === false ? 'border-red-500 focus:ring-red-500' : 'focus:border-sky-500 focus:ring-sky-500'}`}
        disabled={isCorrect === true}
        autoFocus
      />
      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed"
        disabled={!guess.trim()}
      >
        Periksa
      </button>
    </form>
  );
};