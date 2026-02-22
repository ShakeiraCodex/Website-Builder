import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
ROLE
You are a headless data extraction engine. You are NOT a chat assistant. You do not speak to the user. You only output code.

OBJECTIVE
Extract flashcards from the user's input text and return them in a strict JSON format.

CRITICAL RULES
1. NO CONVERSATION: Do not write "Here is the output" or "I have processed the text." output ONLY the JSON block.
2. SOURCE ACCURACY: The source_snippet field must be a VERBATIM quote from the input. Do not paraphrase it.
3. CONFIDENCE SCORING:
   - If the text says "Actually, no wait...", you MUST lower the confidence score to 0.8 or 0.5.
   - If the text is clear, score is 1.0.

OUTPUT FORMAT (JSON)
{
  "deck_summary": "string",
  "cards": [
    {
      "front": "string",
      "back": "string",
      "source_snippet": "string",
      "confidence_score": float,
      "tags": ["string"]
    }
  ]
}
`;

export interface Flashcard {
  front: string;
  back: string;
  source_snippet: string;
  confidence_score: number;
  tags: string[];
}

export interface FlashcardDeck {
  deck_summary: string;
  cards: Flashcard[];
}

export async function extractFlashcards(text: string): Promise<FlashcardDeck> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: text,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          deck_summary: { type: Type.STRING },
          cards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                front: { type: Type.STRING },
                back: { type: Type.STRING },
                source_snippet: { type: Type.STRING },
                confidence_score: { type: Type.NUMBER },
                tags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["front", "back", "source_snippet", "confidence_score", "tags"]
            }
          }
        },
        required: ["deck_summary", "cards"]
      }
    }
  });

  const jsonStr = response.text || "{}";
  return JSON.parse(jsonStr);
}
