
import React, { useState } from 'react';
import { PhaseProps } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';

const Phase1CoreFoundation: React.FC<PhaseProps> = ({ brandIdentity, setBrandIdentity, handleNext }) => {
  const [values, setValues] = useState<string[]>(brandIdentity.values);

  const handleValueChange = (index: number, value: string) => {
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setBrandIdentity(prev => ({ ...prev, [name]: value }));
  }
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setBrandIdentity(prev => ({ ...prev, values }));
      handleNext();
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Phase 1: The Core Foundation</h2>
        <p className="text-slate-600 mt-1">Let's start with the basics. Who are you and who are you for?</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Company / Product Name" id="name" name="name" value={brandIdentity.name} onChange={handleInputChange} placeholder="e.g., 'Aura Coffee'" required />
            <Input label="Primary Function" id="func" name="func" value={brandIdentity.func} onChange={handleInputChange} placeholder="e.g., 'A mobile app for booking haircuts'" required />
        </div>
        <Textarea label="Mission / Primary Goal (One Sentence)" id="mission" name="mission" value={brandIdentity.mission} onChange={handleInputChange} placeholder="e.g., 'To make quality coffee accessible to everyone.'" required />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Textarea label="Primary Target Audience" id="primaryAudience" name="primaryAudience" value={brandIdentity.primaryAudience} onChange={handleInputChange} placeholder="e.g., 'Young professionals, 25-40, in urban areas'" required/>
            <Textarea label="Secondary Audience" id="secondaryAudience" name="secondaryAudience" value={brandIdentity.secondaryAudience} onChange={handleInputChange} placeholder="e.g., 'Tech journalists and local families'"/>
        </div>

        <div>
            <h3 className="text-lg font-medium text-slate-900">Core Values</h3>
            <p className="text-sm text-slate-500 mb-3">List 3-5 guiding principles.</p>
            <div className="space-y-3">
            {values.map((value, index) => (
                <Input
                key={index}
                label={`Value #${index + 1}`}
                id={`value-${index}`}
                value={value}
                onChange={(e) => handleValueChange(index, e.target.value)}
                placeholder={index === 0 ? "e.g., 'Quality'" : index === 1 ? "e.g., 'Authenticity'" : "e.g., 'Community'"}
                required={index < 3}
                />
            ))}
            </div>
        </div>

        <div className="pt-4 flex justify-end">
            <Button type="submit">
                Next: Define Personality
            </Button>
        </div>
      </form>
    </Card>
  );
};

export default Phase1CoreFoundation;
