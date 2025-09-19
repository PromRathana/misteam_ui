import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateContactMessage(name: string, subject: string, lang: 'en' | 'kh'): Promise<string> {
    const model = "gemini-2.5-flash";
    
    const prompt = lang === 'kh' ?
    `Generate a short, professional, and polite inquiry message in Khmer for a company called MIS Teams. 
The sender's name is "${name}" and the subject of the inquiry is "${subject}".
The message should be about 2-3 sentences long.
Example: ជំរាបសួរ MIS Teams, ខ្ញុំឈ្មោះ ${name}។ ខ្ញុំចង់សាកសួរព័ត៌មានបន្ថែមទាក់ទងនឹង ${subject}។ សូមអរគុណ។`
    :
    `Generate a short, professional, and polite inquiry message in English for a company called MIS Teams.
The sender's name is "${name}" and the subject of the inquiry is "${subject}".
The message should be about 2-3 sentences long.
Example: Hello MIS Teams, my name is ${name}. I would like to inquire for more information regarding ${subject}. Thank you.`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });

    return response.text;
}