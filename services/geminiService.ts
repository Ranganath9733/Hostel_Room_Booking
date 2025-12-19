
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getChatResponse(history: ChatMessage[], message: string) {
    try {
      const chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the HostelSync Travel Concierge. 
          Help users find the perfect room based on their needs. 
          Ask about their preferences (social vs private, budget, work needs). 
          You can also provide local travel tips and hostel rules. 
          Keep it friendly, concise, and professional. 
          If they ask about booking, guide them to the booking button in the room cards.`,
        },
      });

      // Simple implementation: Send message and get response
      // For a real app, we'd pass the full history to chats.create history param
      const result = await chat.sendMessage({ message });
      return result.text || "I'm sorry, I couldn't process that. How else can I help you today?";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm having a bit of a technical glitch. Please try again in a moment!";
    }
  }
}

export const geminiService = new GeminiService();
