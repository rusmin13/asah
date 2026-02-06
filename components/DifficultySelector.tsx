import React from 'react';
import { Difficulty } from '../types';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
}

const difficultyColorClasses: Record<Difficulty, { selected: string; unselected: string; ring: string; }> = {
    [Difficulty.EASY]: {
      selected: 'bg-green-500 text-white shadow-md',
      unselected: 'bg-white/5 text-slate-300 hover:bg-white/10',
      ring: 'focus:ring-green-500'
    },
    [Difficulty.MEDIUM]: {
      selected: 'bg-blue-500 text-white shadow-md',
      unselected: 'bg-white/5 text-slate-300 hover:bg-white/10',
      ring: 'focus:ring-blue-500'
    },
    [Difficulty.HARD]: {
      selected: 'bg-red-600 text-white shadow-md',
      unselected: 'bg-white/5 text-slate-300 hover:bg-white/10',
      ring: 'focus:ring-red-500'
    }
  };

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ selectedDifficulty, onSelectDifficulty }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-2">
      <h2 className="text-lg font-semibold text-slate-300 mb-2 sm:mb-0 sm:mr-4">Tingkat Kesulitan:</h2>
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.values(Difficulty) as Difficulty[]).map((level) => {
          const isSelected = selectedDifficulty === level;
          const colors = difficultyColorClasses[level];
          return (
            <button
              key={level}
              onClick={() => onSelectDifficulty(level)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${colors.ring}
                ${isSelected
                  ? colors.selected
                  : colors.unselected
                }`}
            >
              {level}
            </button>
          );
        })}
      </div>
    </div>
  );
};