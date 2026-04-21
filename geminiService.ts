import { GoogleGenAI } from "@google/genai";
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });
export const getChatResponse = async (history: any[]) => {
  const ai = getAI();
  const model = ai.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(history);
  return result.response.text();
};