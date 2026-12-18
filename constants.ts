
import { BrandIdentity, Phase } from './types';

export const PHASES: Phase[] = [
  Phase.CORE_FOUNDATION,
  Phase.PERSONALITY,
  Phase.VOICE,
  Phase.LOOK,
  Phase.SUMMARY,
];

export const INITIAL_BRAND_IDENTITY: BrandIdentity = {
  name: '',
  func: '',
  mission: '',
  primaryAudience: '',
  secondaryAudience: '',
  values: ['', '', ''],
  personality: [],
  fonts: {
    logo: '',
    header: '',
    body: '',
    hierarchy: null,
  },
  colors: {
    light: null,
    dark: null,
    inspiration: '',
  },
};

export const PERSONALITY_PAIRS: { title: string; options: [string, string] }[] = [
    { title: "Tone", options: ["Fun & Playful", "Serious & Professional"] },
    { title: "Style", options: ["Cool & Modern", "Classic & Traditional"] },
    { title: "Attitude", options: ["Supportive & Nurturing", "Aspirational & Motivating"] },
    { title: "Aesthetic", options: ["Earthy & Organic", "Tech & Minimalist"] },
    { title: "Market Position", options: ["Luxurious & Premium", "Accessible & Affordable"] }
];
