import React, { useEffect } from 'react';
import { BrandIdentity } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { SparklesIcon, PaletteIcon, TypeIcon } from '../constants.tsx';

const loadGoogleFont = (fontFamily: string | null) => {
    if (!fontFamily) return;
    const fontId = `font-${fontFamily.replace(/\s+/g, '-')}`;
    if (document.getElementById(fontId)) return;
  
    const link = document.createElement('link');
    link.id = fontId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/\s+/g, '+')}:wght@400;700&display=swap`;
    document.head.appendChild(link);
};

interface SummaryProps {
    brandIdentity: BrandIdentity;
    handleStartOver: () => void;
}

const SummarySection: React.FC<{title: string, icon: React.ReactNode, children: React.ReactNode}> = ({ title, icon, children }) => (
    <section className="py-6 border-b border-slate-200 last:border-b-0">
        <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 text-indigo-600">{icon}</div>
            <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        </div>
        {children}
    </section>
);


const Phase5Summary: React.FC<SummaryProps> = ({ brandIdentity, handleStartOver }) => {
  const { name, func, mission, primaryAudience, secondaryAudience, values, personality, fonts, colors } = brandIdentity;
  
  useEffect(() => {
    loadGoogleFont(fonts.logo);
    loadGoogleFont(fonts.header);
    loadGoogleFont(fonts.body);
  }, [fonts]);

  const lightPalette = colors.light;
  const darkPalette = colors.dark;

  if (!lightPalette || !darkPalette) {
      return (
          <div className="text-center">
              <p>Something went wrong. Please start over.</p>
              <Button onClick={handleStartOver} className="mt-4">Start Over</Button>
          </div>
      )
  }

  const fontHierarchy = fonts.hierarchy;

  return (
    <div className="space-y-6">
        <Card className="p-6 sm:p-8 text-center">
            <h1 style={{ fontFamily: `'${fonts.logo}', sans-serif`, color: lightPalette.primary }} className="text-5xl font-bold">{name || "Your Brand Name"}</h1>
            <p style={{ fontFamily: `'${fonts.body}', sans-serif` }} className="text-lg text-slate-600 mt-2">{mission || "Your brand mission statement."}</p>
        </Card>

        <Card className="p-6 sm:p-8">
            <SummarySection title="Core Foundation" icon={<div className="w-7 h-7 text-indigo-600">{SparklesIcon}</div>}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-4">
                        <div><strong className="block text-slate-600">Function:</strong> <span className="text-slate-800">{func}</span></div>
                        <div><strong className="block text-slate-600">Primary Audience:</strong> <span className="text-slate-800">{primaryAudience}</span></div>
                        <div><strong className="block text-slate-600">Secondary Audience:</strong> <span className="text-slate-800">{secondaryAudience}</span></div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <strong className="block text-slate-600">Core Values:</strong>
                            <ul className="list-disc list-inside text-slate-800">
                                {values.map((v, i) => v && <li key={i}>{v}</li>)}
                            </ul>
                        </div>
                         <div>
                            <strong className="block text-slate-600">Personality:</strong>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {personality.map((p, i) => <span key={i} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{p}</span>)}
                            </div>
                        </div>
                    </div>
                </div>
            </SummarySection>

            <SummarySection title="Brand Voice: Typography" icon={<div className="w-7 h-7 text-indigo-600">{TypeIcon}</div>}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-semibold text-slate-600 mb-2">Logo Font</h3>
                        <p className="text-4xl" style={{fontFamily: `'${fonts.logo}', sans-serif`}}>{fonts.logo}</p>
                    </div>
                    {fontHierarchy && <div>
                        <h3 className="font-semibold text-slate-600 mb-2">Website Hierarchy</h3>
                        <div className="space-y-2">
                            <p style={{fontFamily: `'${fontHierarchy.h1.font}', sans-serif`, fontWeight: fontHierarchy.h1.weight}} className="text-3xl">H1: {fontHierarchy.h1.font}</p>
                            <p style={{fontFamily: `'${fontHierarchy.h2.font}', sans-serif`, fontWeight: fontHierarchy.h2.weight}} className="text-2xl">H2: {fontHierarchy.h2.font}</p>
                            <p style={{fontFamily: `'${fontHierarchy.subtitle.font}', sans-serif`, fontWeight: fontHierarchy.subtitle.weight}} className="text-xl">Subtitle: {fontHierarchy.subtitle.font}</p>
                            <p style={{fontFamily: `'${fontHierarchy.body.font}', sans-serif`, fontWeight: fontHierarchy.body.weight}}>Body: {fontHierarchy.body.font} - The quick brown fox jumps over the lazy dog.</p>
                        </div>
                    </div>}
                </div>
            </SummarySection>

            <SummarySection title="Brand Look: Colors" icon={<div className="w-7 h-7 text-indigo-600">{PaletteIcon}</div>}>
                <div className="space-y-8">
                    <div>
                        <h3 className="font-semibold text-slate-600 mb-2">Light Palette</h3>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                            {Object.entries(lightPalette).map(([key, hex]) => <div key={key} className="text-center"><div className="w-full h-12 rounded" style={{backgroundColor: hex}}></div><p className="text-xs mt-1 capitalize">{key}</p></div>)}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-600 mb-2">Dark Palette</h3>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                             {Object.entries(darkPalette).map(([key, hex]) => <div key={key} className="text-center"><div className="w-full h-12 rounded" style={{backgroundColor: hex}}></div><p className="text-xs mt-1 capitalize">{key}</p></div>)}
                        </div>
                    </div>
                </div>
            </SummarySection>
        </Card>

        <div className="text-center">
             <Button onClick={handleStartOver} variant="primary">Create Another Brand</Button>
        </div>
    </div>
  );
};

export default Phase5Summary;