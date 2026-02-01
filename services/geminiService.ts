import { GoogleGenAI, Type } from "@google/genai";
import { Car } from '../types';

// NOTE: In a real production app, never expose API keys on the client side.
// This should be proxied through a backend. 
// For this demo, we assume the environment variable is injected safely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCarRecommendation = async (userQuery: string, availableCars: Car[]): Promise<string> => {
  try {
    const carContext = availableCars.map(c => 
      `${c.year} ${c.make} ${c.model} (${c.price} EUR, ${c.fuelType}, ${c.mileage}km)`
    ).join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are an expert car sales assistant for "Bombastic Equinox".
        User Query: "${userQuery}"
        
        Here is our current inventory:
        ${carContext}
        
        Based on the user's query, recommend the best car from our inventory. 
        Explain why it fits their needs. If nothing fits perfectly, suggest the closest match.
        Keep it brief (max 3 sentences).
        Be enthusiastic but professional.
      `,
    });
    return response.text || "I couldn't find a specific match, but feel free to browse our filters!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble accessing the garage right now. Please try searching manually.";
  }
};

export const generateListingDescription = async (make: string, model: string, year: number, features: string[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a compelling, sales-oriented description for a used car listing.
      Car: ${year} ${make} ${model}
      Features: ${features.join(', ')}
      Target Audience: Premium buyers.
      Tone: Professional, slightly exciting, trustworthy.
      Length: About 50-70 words.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Fast response needed
      }
    });
    return response.text || "Description generation failed.";
  } catch (error) {
    console.error("Gemini Description Error:", error);
    return "Beautiful car in excellent condition. Contact us for more details.";
  }
};

export const estimateCarValue = async (make: string, model: string, year: number, mileage: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Estimate the market value range (in EUR) for a ${year} ${make} ${model} with ${mileage} km in Germany.
      Return ONLY a JSON object with properties 'min' (number) and 'max' (number). Do not add markdown formatting.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            min: { type: Type.NUMBER },
            max: { type: Type.NUMBER }
          },
          required: ["min", "max"]
        }
      }
    });
    const result = JSON.parse(response.text || "{}");
    if(result.min && result.max) {
      return `€${result.min.toLocaleString()} - €${result.max.toLocaleString()}`;
    }
    return "Valuation unavailable";
  } catch (error) {
    console.error("Valuation error", error);
    return "Valuation service offline";
  }
};