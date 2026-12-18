import React, { useState, useEffect, useCallback } from 'react';
import { PhaseProps, FontSuggestion } from '../types';
import { generateFontSuggestions } from '../services/geminiService';
import Card from './ui/Card';
import Button from './ui/Button';
import Spinner from './ui/Spinner';

const loadGoogleFont = (fontFamily: string) => {
    if (!fontFamily) return;
    const fontId = `font-${fontFamily.replace(/\s+/g, '-')}`;
    if (document.getElementById(fontId)) return;
  
    const link = document.createElement('link');
    link.id = fontId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/\s+/g, '+')}:wght@400;700&display=swap`;
    document.head.appendChild(link);
};


const FontCard: React.FC<{fontName: string, isSelected: boolean, onSelect: () => void}> = ({ fontName, isSelected, onSelect }) => {
    useEffect(() => {
        loadGoogleFont(fontName);
    }, [fontName]);

    return (
        <button onClick={onSelect} className={`p-4 rounded-lg border-2 w-full transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500' : 'border-slate-300 bg-white hover:border-slate-400'}`}>
            <p className="text-2xl" style={{ fontFamily: `'${fontName}', sans-serif` }}>{fontName}</p>
        </button>
    )
}

const FontPairCard: React.FC<{headerFont: string, bodyFont: string, isSelected: boolean, onSelect: () => void}> = ({ headerFont, bodyFont, isSelected, onSelect }) => {
    useEffect(() => {
        loadGoogleFont(headerFont);
        loadGoogleFont(bodyFont);
    }, [headerFont, bodyFont]);

    return (
        <button onClick={onSelect} className={`p-4 rounded-lg border-2 w-full text-left transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500' : 'border-slate-300 bg-white hover:border-slate-400'}`}>
            <p className="text-xl" style={{ fontFamily: `'${headerFont}', sans-serif` }}>{headerFont} (Header)</p>
            <p className="mt-2 text-base" style={{ fontFamily: `'${bodyFont}', sans-serif` }}>{bodyFont} (Body) - The quick brown fox jumps over the lazy dog.</p>
        </button>
    )
}


const Phase3BrandVoice: React.FC<PhaseProps> = ({ brandIdentity, setBrandIdentity, handleNext, handleBack }) => {
  const [suggestions, setSuggestions] = useState<FontSuggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedLogoFont, setSelectedLogoFont] = useState<string>(brandIdentity.fonts.logo);
  const [selectedPairIndex, setSelectedPairIndex] = useState<number | null>(
    brandIdentity.fonts.header ? suggestions?.fontPairings.findIndex(p => p.header === brandIdentity.fonts.header) ?? null : null
  );

  const fetchSuggestions = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const result = await generateFontSuggestions(brandIdentity.personality);
      setSuggestions(result);
    } catch (err) {
      setError('Could not fetch font suggestions. Please try again.');
      console.error(err);
    }
    setIsLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!suggestions) {
      fetchSuggestions();
    }
  }, [suggestions, fetchSuggestions]);

  const handleSubmit = () => {
      if (!selectedLogoFont || selectedPairIndex === null) {
          setError('Please select a logo font and a header/body pair.');
          return;
      }
      const selectedPair = suggestions?.fontPairings[selectedPairIndex];
      if (!selectedPair) return;

      const hierarchy = {
        h1: { font: selectedPair.header, weight: '700' },
        h2: { font: selectedPair.header, weight: '400' },
        subtitle: { font: selectedPair.body, weight: '700' },
        body: { font: selectedPair.body, weight: '400' },
      };

      setBrandIdentity(prev => ({ 
          ...prev, 
          fonts: { 
              logo: selectedLogoFont,
              header: selectedPair.header,
              body: selectedPair.body,
              hierarchy: hierarchy
          } 
        }));
      handleNext();
  }

  return (
    <Card className="p-6 sm:p-8">
        <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Phase 3: The Brand Voice</h2>
            <p className="text-slate-600 mt-1">Let's choose fonts that reflect your personality. We've asked our AI for some suggestions.</p>
        </div>

        {isLoading && (
            <div className="flex flex-col items-center justify-center min-h-[300px]">
                <Spinner />
                <p className="mt-4 text-slate-600">AI is thinking of the perfect fonts...</p>
            </div>
        )}

        {!isLoading && suggestions && (
            <div className="space-y-8">
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">Logo / Title Font</h3>
                    <p className="text-sm text-slate-500 mb-3">Choose one distinctive font for your main logo or title.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {suggestions.logoFonts.map(font => (
                            <FontCard key={font} fontName={font} isSelected={selectedLogoFont === font} onSelect={() => setSelectedLogoFont(font)} />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">Website Header & Body Font Pairing</h3>
                    <p className="text-sm text-slate-500 mb-3">Choose a functional and stylish pair for your website.</p>
                    <div className="space-y-4">
                        {suggestions.fontPairings.map((pair, index) => (
                           <FontPairCard key={index} headerFont={pair.header} bodyFont={pair.body} isSelected={selectedPairIndex === index} onSelect={() => setSelectedPairIndex(index)} />
                        ))}
                    </div>
                </div>
            </div>
        )}
        
        {error && <p className="text-red-600 text-sm mt-4 text-center">{error}</p>}
        
        <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
            <Button variant="secondary" onClick={handleBack}>Back</Button>
            <Button onClick={handleSubmit} disabled={isLoading}>Next: Create Color Palette</Button>
        </div>
    </Card>
  );
};

export default Phase3BrandVoice;