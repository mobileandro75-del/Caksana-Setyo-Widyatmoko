
import { GoogleGenAI, Type } from "@google/genai";
import { TransactionType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function parseTransactionWithAI(text: string): Promise<{
  amount: number;
  description: string;
  category: TransactionType;
} | null> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Parse this Indonesian text into a transaction object: "${text}"`,
      config: {
        systemInstruction: `You are a financial assistant. Extract the amount (number only), description, and category from the user's input. 
        Categories must be strictly one of: 'Pengeluaran', 'Pendapatan', 'Tagihan', 'Tabungan', 'Investasi'.
        If the amount is in 'ribu' (rb) or 'juta' (jt), convert to full numbers (e.g., 50rb -> 50000).
        Always respond in JSON format.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            amount: { type: Type.NUMBER },
            description: { type: Type.STRING },
            category: { 
              type: Type.STRING,
              description: "Must be one of: Pengeluaran, Pendapatan, Tagihan, Tabungan, Investasi"
            },
          },
          required: ["amount", "description", "category"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("AI Parsing Error:", error);
    return null;
  }
}
