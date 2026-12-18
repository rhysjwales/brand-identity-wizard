import React from 'react';
import { PHASES } from '../../constants';
import { Phase } from '../../types';
import { CheckIcon } from '../../constants.tsx';


interface StepIndicatorProps {
  currentPhase: Phase;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentPhase }) => {
  const activeIndex = PHASES.indexOf(currentPhase);

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {PHASES.slice(0, -1).map((phase, phaseIdx) => (
          <li key={phase} className={`relative ${phaseIdx !== PHASES.length - 2 ? 'pr-8 sm:pr-20' : ''}`}>
            {phaseIdx < activeIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-indigo-600" />
                </div>
                <div
                  className="relative flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600"
                >
                  <div className="h-5 w-5 text-white">{CheckIcon}</div>
                </div>
                <span className="block mt-2 text-xs text-center font-semibold text-slate-700">{phase}</span>
              </>
            ) : phaseIdx === activeIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-slate-200" />
                </div>
                <div
                  className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-600 bg-white"
                  aria-current="step"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" aria-hidden="true" />
                </div>
                <span className="block mt-2 text-xs text-center font-semibold text-indigo-600">{phase}</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-slate-200" />
                </div>
                <div
                  className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 bg-white"
                >
                   <span className="h-2.5 w-2.5 rounded-full bg-transparent" aria-hidden="true" />
                </div>
                <span className="block mt-2 text-xs text-center font-medium text-slate-500">{phase}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default StepIndicator;