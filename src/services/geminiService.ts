import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = "gemini-3-flash-preview";

export interface DiseaseInfo {
  diseaseName: string;
  description: string;
  symptoms: string[];
  causes: string;
  treatmentOptions: string[];
  prevention: string[];
}

export interface SymptomAnalysis {
  potentialDiseases: {
    name: string;
    likelihood: 'Low' | 'Medium' | 'High';
    explanation: string;
    recommendedTests: string[];
  }[];
}

export async function getDiseaseInfo(query: string, language: string = 'English'): Promise<DiseaseInfo> {
  const response = await ai.models.generateContent({
    model,
    contents: `Provide detailed medical information for the disease: "${query}" in ${language}. Include symptoms, why they occur (underlying causes), treatment options, and prevention strategies. Ensure the response is entirely in ${language}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diseaseName: { type: Type.STRING },
          description: { type: Type.STRING },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
          causes: { type: Type.STRING, description: "Why these symptoms and the disease occur" },
          treatmentOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
          prevention: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["diseaseName", "description", "symptoms", "causes", "treatmentOptions", "prevention"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export interface PreventionGuide {
  diseaseName: string;
  lifestyleChanges: string[];
  vaccinations: string[];
  screeningRecommendations: string[];
  earlyWarningSigns: string[];
}

export async function analyzeSymptoms(symptoms: string, language: string = 'English'): Promise<SymptomAnalysis> {
  const response = await ai.models.generateContent({
    model,
    contents: `Analyze the following symptoms: "${symptoms}" in ${language}. Suggest 2-4 potential diseases, their likelihood, a brief explanation of why they might be related, and what tests are typically used to diagnose them. Ensure all descriptions and names are in ${language}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          potentialDiseases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                likelihood: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                explanation: { type: Type.STRING },
                recommendedTests: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["name", "likelihood", "explanation", "recommendedTests"],
            },
          },
        },
        required: ["potentialDiseases"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function getPreventionGuide(query: string, language: string = 'English'): Promise<PreventionGuide> {
  const response = await ai.models.generateContent({
    model,
    contents: `Provide a detailed prevention guide for: "${query}" in ${language}. Focus on actionable strategies. Include lifestyle changes, necessary vaccinations (if applicable), recommended screening tests, and early warning signs to watch for. Ensure all text is in ${language}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diseaseName: { type: Type.STRING },
          lifestyleChanges: { type: Type.ARRAY, items: { type: Type.STRING } },
          vaccinations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of vaccines if applicable, otherwise empty" },
          screeningRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          earlyWarningSigns: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["diseaseName", "lifestyleChanges", "vaccinations", "screeningRecommendations", "earlyWarningSigns"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
