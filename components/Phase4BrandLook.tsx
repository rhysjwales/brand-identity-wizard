import React, { useState, useCallback } from 'react';
import { PhaseProps, ColorPalette } from '../types';
import { generateColorPalettes } from '../services/geminiService';
import Card from './ui/Card';
import Button from './ui/Button';
import Spinner from './ui/Spinner';
import Input from './ui/Input';
import { SparklesIcon } from '../constants.tsx';

const ColorSwatch: React.FC<{ label: string, hex: string }> = ({ label, hex }) => (
    <div className="text-center">
        <div className="w-full h-16 rounded-md border border-slate-200" style={{ backgroundColor: hex }}></div>
        <p className="mt-2 text-sm font-medium text-slate-700 capitalize">{label}</p>
        <p className="text-xs text-slate-500">{hex}</p>
    </div>
);

const PalettePreview: React.FC<{ title: string, palette: ColorPalette }> = ({ title, palette }) => (
    <div>
        <h4 className="text-lg font-semibold text-slate-800 mb-4">{title}</h4>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-6">
            {Object.entries(palette).map(([key, value]) => <ColorSwatch key={key} label={key} hex={value} />)}
        </div>
        <h5 className="text-md font-semibold text-slate-700 mb-2">UI Preview</h5>
        <div
            className="p-4 rounded-lg"
            style={{ backgroundColor: palette.background, color: palette.text, border: `1px solid ${palette.neutral}` }}
        >
            <h6 className="font-bold text-lg mb-2">Example Card</h6>
            <p className="text-sm mb-4">This is how components might look.</p>
            <div className="flex gap-2">
                 <button className="px-3 py-1 text-sm rounded-md" style={{ backgroundColor: palette.primary, color: palette.background === '#FFFFFF' || palette.background === '#FFFFF' ? '#FFFFFF' : palette.text }}>Primary Action</button>
                 <button className="px-3 py-1 text-sm rounded-md" style={{ backgroundColor: palette.accent, color: palette.background === '#FFFFFF' || palette.background === '#FFFFF' ? '#FFFFFF' : palette.text }}>Accent</button>
            </div>
        </div>
    </div>
);


const Phase4BrandLook: React.FC<PhaseProps> = ({ brandIdentity, setBrandIdentity, handleNext, handleBack }) => {
    const [inspiration, setInspiration] = useState(brandIdentity.colors.inspiration);
    const [palettes, setPalettes] = useState<{light: ColorPalette, dark: ColorPalette} | null>(
        brandIdentity.colors.light && brandIdentity.colors.dark ? {light: brandIdentity.colors.light, dark: brandIdentity.colors.dark} : null
    );
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = useCallback(async () => {
        if (!inspiration) {
            setError('Please provide some inspiration keywords.');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const result = await generateColorPalettes(inspiration);
            setPalettes(result);
        } catch (err) {
            setError('Could not generate palettes. Please try again.');
            console.error(err);
        }
        setIsLoading(false);
    }, [inspiration]);

    const handleSubmit = () => {
        if (!palettes) {
            setError('Please generate a color palette first.');
            return;
        }
        setBrandIdentity(prev => ({
            ...prev,
            colors: {
                inspiration,
                light: palettes.light,
                dark: palettes.dark
            }
        }));
        handleNext();
    }

    return (
        <Card className="p-6 sm:p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Phase 4: The Brand Look</h2>
                <p className="text-slate-600 mt-1">Describe the feeling your colors should evoke, then let our AI create the perfect palettes.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="w-full">
                    <Input 
                        label="Inspiration Keywords"
                        id="inspiration"
                        value={inspiration}
                        onChange={(e) => setInspiration(e.target.value)}
                        placeholder="e.g., 'Earthy and organic', 'Vibrant and techy'"
                    />
                </div>
                <Button onClick={handleGenerate} disabled={isLoading || !inspiration} className="w-full sm:w-auto flex-shrink-0">
                    {isLoading ? <Spinner size="sm" /> : <div className="w-5 h-5 mr-2">{SparklesIcon}</div>}
                    Generate Palettes
                </Button>
            </div>

            {error && <p className="text-red-600 text-sm mt-4 text-center">{error}</p>}

            {isLoading && (
                <div className="flex flex-col items-center justify-center min-h-[300px]">
                    <Spinner />
                    <p className="mt-4 text-slate-600">AI is mixing the perfect colors...</p>
                </div>
            )}

            {palettes && (
                <div className="mt-8 space-y-10">
                    <PalettePreview title="Light Mode Palette" palette={palettes.light} />
                    <PalettePreview title="Dark Mode Palette" palette={palettes.dark} />
                </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
                <Button variant="secondary" onClick={handleBack}>Back</Button>
                <Button onClick={handleSubmit} disabled={!palettes}>Next: View Summary</Button>
            </div>
        </Card>
    );
};

export default Phase4BrandLook;