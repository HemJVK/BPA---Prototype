
import { GoogleGenAI, Type } from "@google/genai";
import type { EmailDraft } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const emailSchema = {
  type: Type.OBJECT,
  properties: {
    to: {
      type: Type.STRING,
      description: 'The email address of the recipient.',
    },
    subject: {
      type: Type.STRING,
      description: 'The subject line of the email.',
    },
    body: {
      type: Type.STRING,
      description: 'The full body of the email. It should be professional and include any relevant information, like Jira ticket status. Use markdown for formatting, like using `**` for bold text.',
    },
  },
  required: ['to', 'subject', 'body'],
};

export const generateEmailDraft = async (prompt: string): Promise<EmailDraft> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse the following user request and generate an email draft. The user's request is: "${prompt}". You must act as an agent that has access to corporate systems like Jira. If Jira is mentioned, invent a realistic ticket number (e.g., "PROJ-1234") and status (e.g., "In Progress", "Done") to include in the email body.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: emailSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Basic validation
    if (parsedJson.to && parsedJson.subject && parsedJson.body) {
        return parsedJson as EmailDraft;
    } else {
        throw new Error("Generated JSON is missing required fields.");
    }
  } catch (error) {
    console.error("Error generating email draft with Gemini:", error);
    throw new Error("Failed to generate a valid email draft. The AI may have returned an unexpected format.");
  }
};
