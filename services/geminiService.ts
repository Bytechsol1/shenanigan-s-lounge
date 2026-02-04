import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to prevent immediate crashes, though actual calls will fail if missing.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getChefRecommendation = async (mood: string): Promise<string> => {
  if (!ai) {
    return "Our AI Chef is currently on a coffee break (API Key missing). Try our 'Shenanigan' cocktail!";
  }

  const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('\n');

  const prompt = `
    You are the charismatic head bartender and chef at "Shenanigan's", a fun lounge in Fairbanks, Alaska.
    
    A customer just told you their mood is: "${mood}".
    
    Based on our menu below, recommend ONE drink and ONE food item that pairs well with their mood.
    Keep the tone fun, welcoming, and slightly cheeky. Keep it under 50 words.
    
    MENU:
    ${menuContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I recommend the Cushman Burger and a cold beer!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble thinking clearly, but you can't go wrong with The Shenanigan cocktail!";
  }
};