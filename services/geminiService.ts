import { GoogleGenAI, Type, Schema } from "@google/genai";
import { InventoryItem, FinancialMetric, ForecastResult } from '../types';

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * AI Application 1: Demand Forecasting
 * Uses historical data to predict stock needs.
 */
export const generateDemandForecast = async (inventory: InventoryItem[]): Promise<ForecastResult[]> => {
  if (!apiKey) throw new Error("API Key missing");

  const model = "gemini-2.5-flash";
  
  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        itemName: { type: Type.STRING },
        currentStock: { type: Type.NUMBER },
        predictedUsage: { type: Type.NUMBER, description: "Predicted usage for next 30 days" },
        recommendedOrder: { type: Type.NUMBER, description: "Amount to order to maintain safety stock" },
        riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
        reasoning: { type: Type.STRING, description: "Brief explanation of the forecast" }
      },
      required: ["itemName", "currentStock", "predictedUsage", "recommendedOrder", "riskLevel", "reasoning"]
    }
  };

  const prompt = `
    Analyze the following hospital inventory data. 
    Based on the 'usageRate' (daily avg) and 'expiryDate', predict the needs for the next 30 days.
    Identify items at risk of stockout or expiration.
    
    Inventory Data:
    ${JSON.stringify(inventory)}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2, // Low temperature for analytical tasks
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as ForecastResult[];
  } catch (error) {
    console.error("Forecasting Error:", error);
    return [];
  }
};

/**
 * AI Application 2: Executive Financial Summary
 * Summarizes P&L data for non-financial stakeholders.
 */
export const generateFinancialSummary = async (financials: FinancialMetric[], pendingClaims: number): Promise<string> => {
  if (!apiKey) return "API Key missing. Cannot generate summary.";

  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are a CFO assistant. Write a concise executive summary for the Hospital Director based on the recent financial performance.
    Highlight trends in revenue vs expenses, profit margins, and comment on the pending insurance claims volume.
    Keep it professional but easy to understand.
    
    Financial Data (Last 5 months):
    ${JSON.stringify(financials)}
    
    Total Pending Insurance Claims Value: $${pendingClaims}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        maxOutputTokens: 300,
        temperature: 0.5,
      }
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Financial Summary Error:", error);
    return "Error generating financial summary.";
  }
};

/**
 * AI Application 3: Diagnosis Assistant (Chat)
 * Simple RAG-like interface for medical protocols (Simulated RAG).
 */
export const getDiagnosisAssistance = async (query: string, history: string[]): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  const model = "gemini-2.5-flash"; // Using flash for speed in chat
  
  // Construct a chat-like history in the prompt for simplicity in this stateless function
  // In a real app, use ai.chats.create()
  const prompt = `
    System: You are a Medical Protocol Assistant for a hospital ERP. 
    Provide brief, checklist-style guidance based on standard medical protocols. 
    Disclaimer: You are an AI, not a doctor. 
    
    User Query: ${query}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Assistant Error:", error);
    return "Service unavailable.";
  }
};
