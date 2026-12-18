
import { GoogleGenAI, Type } from "@google/genai";
import { ColorPalette, FontSuggestion } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the key is always present.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateFontSuggestions = async (personality: string[]): Promise<FontSuggestion> => {
  const personalityString = personality.join(', ');
  const prompt = `Based on a brand personality described as "${personalityString}", suggest fonts. The fonts must be available on Google Fonts.
  1. Suggest 3 distinct fonts for a logo or main title. They should have strong character.
  2. Suggest 3 professionally paired font combinations for website headers and body text. The body font must be highly readable.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            logoFonts: {
              type: Type.ARRAY,
              description: "3 distinct Google Fonts for a logo.",
              items: { type: Type.STRING }
            },
            fontPairings: {
              type: Type.ARRAY,
              description: "3 pairs of Google Fonts for headers and body.",
              items: {
                type: Type.OBJECT,
                properties: {
                  header: { type: Type.STRING, description: "Font for headers." },
                  body: { type: Type.STRING, description: "Font for body text." }
                },
                required: ["header", "body"]
              }
            }
          },
          required: ["logoFonts", "fontPairings"]
        },
      }
    });

    const jsonText = response.text;
    const suggestions = JSON.parse(jsonText);
    return suggestions;

  } catch (error) {
    console.error("Error generating font suggestions:", error);
    // Fallback in case of API error
    return {
        logoFonts: ["Montserrat", "Playfair Display", "Lobster"],
        fontPairings: [
            { header: "Poppins", body: "Lato" },
            { header: "Oswald", body: "Open Sans" },
            { header: "Lora", body: "Source Sans 3" },
        ]
    };
  }
};

const colorPaletteSchema = {
    type: Type.OBJECT,
    properties: {
        background: { type: Type.STRING, description: "Hex code for main background. (e.g. #FFFFFF)" },
        text: { type: Type.STRING, description: "Hex code for primary text. (e.g. #111827)" },
        primary: { type: Type.STRING, description: "Hex code for primary actions like buttons. (e.g. #4F46E5)" },
        accent: { type: Type.STRING, description: "Hex code for a bright, eye-catching accent. (e.g. #EC4899)" },
        secondaryAccent: { type: Type.STRING, description: "A secondary, less prominent accent color. (e.g. #8B5CF6)"},
        neutral: { type: Type.STRING, description: "Hex code for borders, dividers, subtle text. (e.g. #D1D5DB)" }
    },
    required: ["background", "text", "primary", "accent", "secondaryAccent", "neutral"]
};


export const generateColorPalettes = async (inspiration: string): Promise<{light: ColorPalette, dark: ColorPalette}> => {
    try {
        // 1. Generate Light Palette
        const lightPrompt = `Generate a 6-color light-mode web palette inspired by the theme: "${inspiration}". The background should be very light (white or off-white). The text color must have high contrast with the background.`;
        const lightResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: lightPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: colorPaletteSchema
            }
        });

        const lightPalette: ColorPalette = JSON.parse(lightResponse.text);

        // 2. Generate Dark Palette based on Light Palette
        const darkPrompt = `Given this light mode palette: ${JSON.stringify(lightPalette)}. Create a corresponding dark mode palette.
        - The dark background must be a very dark color (e.g., a dark slate or near-black).
        - The dark text color must be very light for high contrast.
        - Recalibrate the primary, accent, and secondaryAccent colors to be visually comfortable on the dark background. They might need to be slightly lighter or less saturated.
        - The neutral color should be a dark gray, suitable for borders on a dark surface.
        Ensure the "vibe" of the brand, inspired by "${inspiration}", is maintained.`;

        const darkResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: darkPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: colorPaletteSchema
            }
        });
        const darkPalette: ColorPalette = JSON.parse(darkResponse.text);

        return { light: lightPalette, dark: darkPalette };

    } catch (error) {
        console.error("Error generating color palettes:", error);
        // Fallback in case of API error
        return {
            light: { background: "#FFFFFF", text: "#111827", primary: "#4F46E5", accent: "#EC4899", secondaryAccent: "#10B981", neutral: "#E5E7EB" },
            dark: { background: "#1F2937", text: "#F9FAFB", primary: "#6366F1", accent: "#F472B6", secondaryAccent: "#34D399", neutral: "#4B5563" }
        };
    }
};
