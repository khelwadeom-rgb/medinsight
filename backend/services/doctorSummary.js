import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateDoctorSummary = async (text) => {
  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert AI clinical insight engine named MedLens.

Read the following medical report and generate a highly concise "Doctor Quick Summary".

Requirements:
- 1–3 sentences maximum
- Professional medical tone
- Highlight key diseases, medications, allergies, or abnormal lab results

Example:
Patient has Type 2 Diabetes with elevated blood glucose levels and is currently taking Metformin. Allergy to Penicillin detected.

Medical Report Text:
"${text.substring(0, 3000)}"

Return ONLY the summary text. Do NOT return JSON.
`;

    const result = await model.generateContent(prompt);

    let summary = result.response.text();

    // Clean possible markdown formatting
    summary = summary
      .replace(/```/g, "")
      .replace(/json/g, "")
      .trim();

    return summary;

  } catch (error) {

    console.error("Error generating doctor summary:", error);

    return "Your medical report has been processed. Please review the detailed insights below and consult your physician with any questions.";
  }
};