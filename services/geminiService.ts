import { GoogleGenAI, Type } from "@google/genai";

/**
 * Senior EdTech Gemini Service
 * Ưu tiên lấy Key từ localStorage để người dùng có thể tự cấu hình.
 */
const getActiveApiKey = () => {
  return localStorage.getItem('user_gemini_key') || process.env.API_KEY;
};

export const getWritingFeedback = async (text: string, context: string) => {
  const apiKey = getActiveApiKey();
  if (!apiKey) {
    throw new Error("AI Configuration Missing: Please set API Key in settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Act as an expert English examiner for Grade 11 students. Analyze the following essay based on the curriculum topic.
    
    Rubric (10-point scale total):
    1. Task Response (max 2.5): Development of ideas and relevance.
    2. Coherence & Cohesion (max 2.5): Logical flow and use of linking words.
    3. Lexical Resource (max 2.5): Accuracy and variety of theme-related vocabulary.
    4. Grammatical Range (max 2.5): Accuracy and range of structures.
    
    Context: ${context}
    Student Essay: "${text}"
    
    Provide feedback in the following JSON format:
    {
      "score": number,
      "criteriaScores": {
        "taskResponse": number,
        "coherence": number,
        "vocabulary": number,
        "grammar": number
      },
      "positives": string[],
      "improvements": string[],
      "detailedAnalysis": string
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          criteriaScores: {
            type: Type.OBJECT,
            properties: {
              taskResponse: { type: Type.NUMBER },
              coherence: { type: Type.NUMBER },
              vocabulary: { type: Type.NUMBER },
              grammar: { type: Type.NUMBER }
            },
            required: ["taskResponse", "coherence", "vocabulary", "grammar"]
          },
          positives: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
          detailedAnalysis: { type: Type.STRING }
        },
        required: ["score", "criteriaScores", "positives", "improvements", "detailedAnalysis"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getSpeakingFeedback = async (targetSentence: string, errors: string[]) => {
  const apiKey = getActiveApiKey();
  if (!apiKey) throw new Error("AI Configuration Missing.");

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Target Sentence: "${targetSentence}"
    Identified Errors: [${errors.join(', ')}]
    Provide feedback format JSON: { "feedbackItems": string[] }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          feedbackItems: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["feedbackItems"]
      }
    }
  });

  return JSON.parse(response.text || '{"feedbackItems":[]}');
};

export const generateVocabImage = async (word: string, vietnamese: string) => {
  const apiKey = getActiveApiKey();
  if (!apiKey) throw new Error("AI Configuration Missing.");

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `Educational illustration for: "${word}" (${vietnamese}). Clean, modern style.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio: "1:1" } }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  return null;
};