
import { GoogleGenAI, Type } from "@google/genai";
import { EcoMetrics, EnergyInsight } from "../types";

const getAIClient = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
    console.warn("Gemini API key is not set or using placeholder.");
  }
  return new GoogleGenAI({ apiKey: apiKey || "" });
};

export const analyzeEnergyState = async (metrics: EcoMetrics): Promise<EnergyInsight[]> => {
  const ai = getAIClient();
  const prompt = `
    Analyze the following energy and emission metrics for a conservation hub:
    - Live Power Output: ${metrics.livePower} MW
    - Peak Load Observed: ${metrics.peakLoad} MW
    - Total CO2 Emission: ${metrics.totalCO2} Tons
    - Total Consumption: ${metrics.totalConsumption} MWh
    
    Provide 3 key ecological insights or environmental warnings based on these energy usage patterns.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              urgency: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
              recommendation: { type: Type.STRING }
            },
            required: ["title", "description", "urgency", "recommendation"]
          }
        },
        systemInstruction: "You are EcoSense AI, a world-class Environmental Scientist and Energy Conservation Strategist. You specialize in optimizing energy consumption to minimize carbon footprints in conservation sectors."
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return [];
  }
};

export const chatWithAssistant = async (history: { role: string, parts: { text: string }[] }[], message: string) => {
  const ai = getAIClient();
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are the EcoSense Assistant, an AI conservation specialist. You help rangers and scientists understand ecological telemetry, energy consumption, carbon foot printing, and habitat restoration. Keep responses precise, scientific, and focused on ecological health and energy efficiency."
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble connecting to the environmental sensors. Please try again in a moment.";
  }
};
