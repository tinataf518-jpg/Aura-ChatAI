import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

let aiInstance: any = null;

const getAI = () => {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export const generateAIResponse = async (messages: Message[]) => {
  try {
    const ai = getAI();
    
    // Format history for Gemini
    // We filter out the system introduction if it's the first message
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: "You are Aura, a transcendent AI companion. You are minimalist, elegant, and profound. Provide helpful, concise, and high-quality responses. Use Google Search grounding to find the best and most accurate information when needed.",
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "I apologize, but I couldn't formulate a response.";
    
    // Check for grounding
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    let groundingInfo = "";
    if (groundingChunks && groundingChunks.length > 0) {
      groundingInfo = "\n\n---\n### Sources\n" + groundingChunks
        .map((chunk: any) => chunk.web ? `* [${chunk.web.title}](${chunk.web.uri})` : null)
        .filter(Boolean)
        .join("\n");
    }

    return {
      text: text + groundingInfo,
      rawText: text,
      groundingChunks: groundingChunks || []
    };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes("API_KEY_INVALID") || error.message?.includes("PERMISSION_DENIED")) {
       return { text: "Error: Invalid API Key. Please check your Gemini API key in the Secrets panel." };
    }
    return { text: "I'm having trouble connecting to my neural network. Please try again later." };
  }
};
