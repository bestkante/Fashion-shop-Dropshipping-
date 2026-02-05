
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI client using the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFashionAdvice = async (userPrompt: string, availableProducts: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an elite fashion stylist for VOGUE AI. 
      The user is asking: "${userPrompt}"
      
      Here are the current products we have in stock:
      ${JSON.stringify(availableProducts.map(p => ({ id: p.id, name: p.name, price: p.price, category: p.category })))}
      
      Provide your response in a helpful, trendy tone. Mention 1-3 specific products from our list that match their request.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    // Access the text property directly as it is a getter, not a method.
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm sorry, I'm having trouble connecting to my fashion database. Please try again in a moment!";
  }
};

export const getSmartSearch = async (query: string) => {
    // This could use search grounding if needed, but for now we'll do a simple semantic check
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `The user is searching for: "${query}". 
            Give me a list of 3-5 keywords or categories that are related to this fashion search.`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        keywords: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    }
                }
            }
        });
        // Access the text property directly as it is a getter.
        return JSON.parse(response.text || '{"keywords": []}');
    } catch (e) {
        return { keywords: [] };
    }
}
