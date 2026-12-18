import React, { useState } from 'react';
import { Phase, BrandIdentity } from './types';
import { INITIAL_BRAND_IDENTITY, PHASES } from './constants';
import Phase1CoreFoundation from './components/Phase1CoreFoundation';
import Phase2BrandPersonality from './components/Phase2BrandPersonality';
import Phase3BrandVoice from './components/Phase3BrandVoice';
import Phase4BrandLook from './components/Phase4BrandLook';
import Phase5Summary from './components/Phase5Summary';
import StepIndicator from './components/ui/StepIndicator';
import { BrandLogoIcon } from './constants.tsx';

const App: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<Phase>(Phase.CORE_FOUNDATION);
  const [brandIdentity, setBrandIdentity] = useState<BrandIdentity>(INITIAL_BRAND_IDENTITY);

  const handleNext = () => {
    const currentIndex = PHASES.indexOf(currentPhase);
    if (currentIndex < PHASES.length - 1) {
      setCurrentPhase(PHASES[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const currentIndex = PHASES.indexOf(currentPhase);
    if (currentIndex > 0) {
      setCurrentPhase(PHASES[currentIndex - 1]);
    }
  };
  
  const handleStartOver = () => {
      setBrandIdentity(INITIAL_BRAND_IDENTITY);
      setCurrentPhase(Phase.CORE_FOUNDATION);
  }

  const renderPhaseComponent = () => {
    const props = {
      brandIdentity,
      setBrandIdentity,
      handleNext,
      handleBack,
    };

    switch (currentPhase) {
      case Phase.CORE_FOUNDATION:
        return <Phase1CoreFoundation {...props} />;
      case Phase.PERSONALITY:
        return <Phase2BrandPersonality {...props} />;
      case Phase.VOICE:
        return <Phase3BrandVoice {...props} />;
      case Phase.LOOK:
        return <Phase4BrandLook {...props} />;
      case Phase.SUMMARY:
        return <Phase5Summary brandIdentity={brandIdentity} handleStartOver={handleStartOver} />;
      default:
        return <Phase1CoreFoundation {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-4xl mx-auto mb-8 text-center">
         <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-10 h-10 text-indigo-600">
                {BrandLogoIcon}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Brand Identity Wizard
            </h1>
        </div>
        <p className="text-slate-600 text-lg">
          Craft a unique brand identity with the power of AI.
        </p>
      </header>
      
      <main className="w-full flex-grow flex flex-col items-center">
        {currentPhase !== Phase.SUMMARY && (
          <div className="w-full max-w-xl mb-8">
            <StepIndicator currentPhase={currentPhase} />
          </div>
        )}
        <div className="w-full max-w-4xl">
            {renderPhaseComponent()}
        </div>
      </main>
      <footer className="w-full max-w-4xl mx-auto mt-12 text-center text-slate-500 text-sm">
        <p>Powered by React, Tailwind CSS, and Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;