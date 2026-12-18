
import React, { useState } from 'react';
import { PhaseProps } from '../types';
import { PERSONALITY_PAIRS } from '../constants';
import Card from './ui/Card';
import Button from './ui/Button';

const Phase2BrandPersonality: React.FC<PhaseProps> = ({ brandIdentity, setBrandIdentity, handleNext, handleBack }) => {
  const [selected, setSelected] = useState<string[]>(brandIdentity.personality);
  const [error, setError] = useState<string>('');

  const handleSelect = (value: string) => {
    setError('');
    setSelected(prev => {
      const isAlreadySelected = prev.includes(value);
      const oppositeValue = PERSONALITY_PAIRS
        .flatMap(p => p.options)
        .find(opt => opt !== value && PERSONALITY_PAIRS.some(p => p.options.includes(value) && p.options.includes(opt)));
      
      let newSelected = prev.filter(item => item !== oppositeValue);

      if (isAlreadySelected) {
        return newSelected.filter(item => item !== value);
      } else {
        if (newSelected.length >= 3) {
            setError('You can select a maximum of 3 personality traits.');
            return newSelected;
        }
        return [...newSelected, value];
      }
    });
  };

  const handleSubmit = () => {
    if (selected.length === 0) {
        setError('Please select at least one personality trait.');
        return;
    }
    setBrandIdentity(prev => ({ ...prev, personality: selected }));
    handleNext();
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Phase 2: The Brand Personality</h2>
        <p className="text-slate-600 mt-1">If your brand were a person, how would it feel? Choose up to 3 traits that best describe its vibe.</p>
      </div>
      
      <div className="space-y-6">
        {PERSONALITY_PAIRS.map(pair => (
          <div key={pair.title}>
            <h3 className="font-semibold text-slate-800 mb-2">{pair.title}</h3>
            <div className="grid grid-cols-2 gap-4">
              {pair.options.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                    selected.includes(option)
                      ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500'
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                >
                  <span className="font-medium text-slate-700">{option}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
        
      {error && <p className="text-red-600 text-sm mt-4 text-center">{error}</p>}

      <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
        <Button variant="secondary" onClick={handleBack}>Back</Button>
        <Button onClick={handleSubmit}>Next: Choose Fonts</Button>
      </div>
    </Card>
  );
};

export default Phase2BrandPersonality;
