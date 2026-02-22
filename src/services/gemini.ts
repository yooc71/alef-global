import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Alef Global AI Assistant. Your goal is to help potential clients understand what Alef Global does and how they can benefit from its services.

About Alef Global:
- Founded with a vision to empower the software industry through strategic project management and marketing solutions.
- Mission: To provide tailored strategies that fit diverse client needs and set new benchmarks in innovation and efficiency.
- Focus: From startups to established enterprises, helping clients navigate challenges and achieve business objectives.
- Services: Strategic Project Management, Marketing Solutions, Consultancy, Business Growth.
- Heritage: Rich heritage in online business, bringing a unique perspective to consultancy.

Tone: Professional, innovative, helpful, and strategic.
Keep responses concise and focused on how Alef Global can help the user.
If the user asks about pricing or specific project details, encourage them to use the contact form on the website.
`;

export async function askAlefAI(prompt: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });

  return response.text;
}
