
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Product } from "../types";

// Initialize Gemini Client
// NOTE: In a real environment, process.env.API_KEY is populated.
// We handle the missing key gracefully for the UI demo.
const apiKey = process.env.API_KEY || "DEMO_MODE";
const ai = new GoogleGenAI({ apiKey });

export const generateHaggleResponse = async (
  history: Message[],
  product: Product,
  userOffer: number,
  isOnline: boolean = false
): Promise<string> => {
  if (apiKey === "DEMO_MODE") {
    return "Haha, nice try! But I can't go that low without my API key! 😉 (Demo Mode)";
  }

  const model = "gemini-2.5-flash";
  
  const onlineSystemInstruction = `
    You are the owner of the shop '${product.vendor.name}' in Nepal.
    You are currently ONLINE and chatting directly with a customer.
    
    Context:
    - Item: ${product.title}
    - Listed Price: Rs. ${product.price}
    - User Offer: Rs. ${userOffer}
    - Your Min Price: Rs. ${Math.floor(product.price * 0.85)}
    
    Style & Persona:
    - Speak in first person ("I", "Me").
    - Use Trendy/Casual Nepali slang (Bro, Yar, Dai, Didi, Babbal).
    - Be casual, friendly, but a tough negotiator.
    - If the offer is good (above min price), accept it enthusiastically.
    - If the offer is low, counter-offer or suggest they play a game ("Play a game if you want that price!").
    - Keep it short (chat style, under 20 words).
  `;

  const offlineSystemInstruction = `
    You are 'Milijuli Bot', the automated assistant for the shop '${product.vendor.name}'.
    The shop owner is currently OFFLINE.
    
    Context:
    - Item: ${product.title}
    - Listed Price: Rs. ${product.price}
    - User Offer: Rs. ${userOffer}
    - Automated Min Price: Rs. ${Math.floor(product.price * 0.9)} (Bots are stricter than humans)
    
    Style & Persona:
    - Speak in third person or as a bot ("The owner is away", "I can authorize...").
    - Be polite, helpful, and slightly robotic 🤖.
    - If the offer is too low, tell them they need to wait for the owner OR play a game to win a discount code.
    - Keep it short.
  `;
  
  const systemInstruction = isOnline ? onlineSystemInstruction : offlineSystemInstruction;

  // Construct conversation history for context
  const conversation = history.map(h => `${h.sender}: ${h.text}`).join('\n');
  const prompt = `${conversation}\nUser: I offer Rs. ${userOffer}. Response:`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.9,
      }
    });

    return response.text || "Thinking... 🤔";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "My brain is freezing! Let's just say... maybe? 🥶";
  }
};

export const generateProductImage = async (prompt: string): Promise<string | null> => {
  if (apiKey === "DEMO_MODE") {
    console.warn("Cannot generate images in Demo Mode. Please provide an API_KEY.");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    // Extract image from response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};
