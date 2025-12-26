
import { GoogleGenAI, Type } from "@google/genai";
import { Preset } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getPresetRecommendation(userQuery: string, availablePresets: Preset[]) {
  const presetSummary = availablePresets.map(p => ({
    id: p.id,
    title: p.title,
    category: p.category,
    description: p.description
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      User is looking for an Alight Motion preset. 
      Available presets: ${JSON.stringify(presetSummary)}
      User request: "${userQuery}"
      
      Recommend the top 1-2 presets from the list that best match the query. 
      Also provide a helpful editing tip related to the request.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendedPresetIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          explanation: {
            type: Type.STRING,
            description: "Why these were recommended"
          },
          proTip: {
            type: Type.STRING,
            description: "A professional editing tip for Alight Motion"
          }
        },
        required: ["recommendedPresetIds", "explanation", "proTip"]
      }
    }
  });

  try {
    // Fix: Using the property .text directly and trimming whitespace as recommended
    const jsonStr = response.text?.trim();
    if (!jsonStr) return null;
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
}
