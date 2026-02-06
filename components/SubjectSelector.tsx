import React from 'react';
import { Subject } from '../types';

interface SubjectSelectorProps {
  selectedSubject: Subject;
  onSelectSubject: (subject: Subject) => void;
}

export const SubjectSelector: React.FC<SubjectSelectorProps> = ({ selectedSubject, onSelectSubject }) => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
      {(Object.values(Subject) as Subject[]).map((subj) => {
        const isSelected = selectedSubject === subj;
        return (
          <button
            key={subj}
            onClick={() => onSelectSubject(subj)}
            className={`px-5 py-2 text-md font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 shadow
              ${isSelected
                ? 'bg-sky-600 text-white'
                : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
          >
            {subj}
          </button>
        );
      })}
    </div>
  );
};