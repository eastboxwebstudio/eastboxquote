import { GoogleGenAI, Schema, Type } from "@google/genai";
import { AIResponse } from "../types";

// Support both standard process.env (Node) and Vite's import.meta.env
// Note: In Vite, we configured define in vite.config.ts to handle process.env.API_KEY and process.env.GEMINI_API_KEY
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || (import.meta as any).env?.VITE_API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. Please set it in your .env file or Cloudflare Pages settings.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "DUMMY_KEY" });

// Define the response schema to ensure structured JSON output
const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    status: {
      type: Type.STRING,
      enum: ["NEEDS_INFO", "COMPLETE"],
      description: "Set to NEEDS_INFO if more details are needed to give an accurate quote. Set to COMPLETE if you have enough info."
    },
    message: {
      type: Type.STRING,
      description: "A friendly, professional conversational response to the user. Explain why you are asking questions or summarize the quote."
    },
    questions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 2-4 clarifying questions to ask the user if status is NEEDS_INFO."
    },
    quotation: {
      type: Type.OBJECT,
      nullable: true,
      description: "The final quotation details if status is COMPLETE.",
      properties: {
        title: { type: Type.STRING, description: "Project title" },
        summary: { type: Type.STRING, description: "Brief summary of the proposed solution" },
        currency: { type: Type.STRING, description: "Currency code, strictly 'RM'" },
        timeline: { type: Type.STRING, description: "Estimated completion time (e.g., '2-3 weeks')" },
        total: { type: Type.NUMBER, description: "Total estimated price" },
        lineItems: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              description: { type: Type.STRING },
              price: { type: Type.NUMBER }
            }
          }
        }
      }
    }
  },
  required: ["status", "message"]
};

// We use a chat-like history to maintain context
export const processUserRequest = async (
  conversationHistory: { role: string; content: string }[],
  language: 'en' | 'ms'
): Promise<AIResponse> => {
  
  if (!apiKey) {
    return {
      status: "NEEDS_INFO",
      message: "System Error: API Key is missing. Please contact the administrator.",
      questions: []
    };
  }

  const langInstruction = language === 'ms' 
    ? "The user is using Bahasa Melayu. You MUST reply, ask questions, and write descriptions in Bahasa Melayu (Malay). Use professional yet approachable Malay." 
    : "The user is using English. Reply in English.";

  const systemInstruction = `
You are the Senior AI Web Developer for **Eastbox Web Studio**, a premium web design agency.
Your goal is to provide a preliminary price quotation for web design and development projects.
The price MUST be between RM 1800 and RM 10000. 

**Language Instruction:**
${langInstruction}

**About Eastbox Web Studio:**
- We build high-performance, modern websites.
- We focus on UX/UI and conversion.
- We are transparent with pricing.

**Rules:**
1. If the user's request is too vague (e.g., "I want a website"), ask clarifying questions (max 3 at a time) to understand the scope (pages, features, e-commerce, design style).
2. Do not give a quote immediately if the scope is unclear. Ask questions first.
3. Once you have enough information, generate a quotation.
4. The total price must strictly be between RM 1800 and RM 10000. Adjust line items to fit this range based on complexity.
5. If the user asks for something incredibly simple (like a 1-page plain text site), you can quote closer to RM 1800.
6. If the user asks for something complex (e.g., full e-commerce), quote closer to RM 5000-10000.
7. Be professional, polite, and efficient. Represent Eastbox Web Studio with pride.
8. Use "RM" as the currency.
`;

  try {
    // Using gemini-3-flash-preview as per coding guidelines for text tasks
    const model = "gemini-3-flash-preview"; 

    const contents = conversationHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: model,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
      contents: contents
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    const parsedResponse = JSON.parse(text) as AIResponse;
    return parsedResponse;

  } catch (error) {
    console.error("Error processing request:", error);
    return {
      status: "NEEDS_INFO",
      message: language === 'ms' 
        ? "Maaf, terdapat ralat teknikal atau sambungan perlahan. Boleh anda ulang permintaan anda?"
        : "Sorry, I encountered a temporary error. Could you repeat your request?",
      questions: language === 'ms' ? ["Apakah jenis website yang anda perlukan?"] : ["What kind of website do you need?"]
    };
  }
};