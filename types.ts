import type { Dispatch, SetStateAction } from 'react';

export enum Phase {
  CORE_FOUNDATION = 'Core Foundation',
  PERSONALITY = 'Brand Personality',
  VOICE = 'Brand Voice',
  LOOK = 'Brand Look',
  SUMMARY = 'Summary',
}

export interface ColorPalette {
  background: string;
  text: string;
  primary: string;
  accent: string;
  secondaryAccent: string;
  neutral: string;
}

export interface FontHierarchy {
    h1: { font: string; weight: string; };
    h2: { font: string; weight: string; };
    subtitle: { font: string; weight: string; };
    body: { font: string; weight: string; };
}

export interface BrandIdentity {
  name: string;
  func: string;
  mission: string;
  primaryAudience: string;
  secondaryAudience: string;
  values: string[];
  personality: string[];
  fonts: {
    logo: string;
    header: string;
    body: string;
    hierarchy: FontHierarchy | null;
  };
  colors: {
    light: ColorPalette | null;
    dark: ColorPalette | null;
    inspiration: string;
  };
}

export interface PhaseProps {
  brandIdentity: BrandIdentity;
  setBrandIdentity: Dispatch<SetStateAction<BrandIdentity>>;
  handleNext: () => void;
  handleBack: () => void;
}

export interface FontSuggestion {
    logoFonts: string[];
    fontPairings: {
        header: string;
        body: string;
    }[];
}