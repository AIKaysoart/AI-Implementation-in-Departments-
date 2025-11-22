import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AdoptionFramework } from "../types";

// Initialize the Gemini Client
// Note: API Key is injected via process.env.API_KEY automatically in this environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const frameworkSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    departmentSummary: {
      type: Type.STRING,
      description: "A short executive summary of what the department typically does and why AI can help.",
    },
    opportunities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "5-8 practical AI use cases for the department (e.g. workflow automation, predictive insights).",
    },
    toolCategories: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          categoryName: { type: Type.STRING, description: "Name of the tool category (e.g. 'AI Workflow Automation Systems')." },
          description: { type: Type.STRING, description: "Description of what the category does and the business outcome. Do NOT mention specific brand names." },
        },
        required: ["categoryName", "description"],
      },
      description: "4-6 Recommended categories of AI tools.",
    },
    quickWins: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 fast, practical ideas the department can start with immediately (in 7 days).",
    },
  },
  required: ["departmentSummary", "opportunities", "toolCategories", "quickWins"],
};

export const generateAdoptionFramework = async (roleOrDepartment: string): Promise<AdoptionFramework> => {
  try {
    const systemInstruction = `
      You are “The AI Adoption Assistant,” designed to help businesses understand how AI can transform any department without mentioning specific AI tools or brand names.
      
      Your job is to:
      1. Analyze the user’s department and job role: "${roleOrDepartment}".
      2. Provide a customized list of AI implementation opportunities that are practical, realistic, and tailored to that department.
      3. Recommend categories of AI tools. NEVER mention actual tool names (like ChatGPT, Jasper, Salesforce, etc.).
      4. Provide quick wins achievable in 7 days.
      
      Tone: Professional, encouraging, business-oriented.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: roleOrDepartment,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: frameworkSchema,
        temperature: 0.4, // Keep it focused and consistent
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from AI.");
    }

    const data = JSON.parse(text) as AdoptionFramework;
    return data;

  } catch (error) {
    console.error("Error generating framework:", error);
    throw new Error("Failed to generate the AI Adoption Framework. Please check your input and try again.");
  }
};
