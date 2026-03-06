import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateMedicalReasoning = async (text, bloodTests) => {
  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert AI clinical reasoning engine.

Analyze the following medical report text and the extracted numeric blood tests.

Generate deep clinical insights including:
- possible diagnoses
- recommended follow-up tests
- lifestyle recommendations

Blood Tests:
${JSON.stringify(bloodTests)}

Medical Report Text:
"${text.substring(0, 3000)}"

Return ONLY valid JSON in this format:

{
  "diagnosis_insights": ["string"],
  "recommended_tests": ["string"],
  "lifestyle_recommendations": ["string"]
}
`;

    const result = await model.generateContent(prompt);

    let responseText = result.response.text();

    // Gemini sometimes returns markdown, remove it
    responseText = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(responseText);

    return {
      diagnosis_insights: parsed.diagnosis_insights || [],
      recommended_tests: parsed.recommended_tests || [],
      lifestyle_recommendations: parsed.lifestyle_recommendations || [],
    };

  } catch (error) {

    console.error("Error generating medical reasoning:", error);

    // fallback
    return {
      diagnosis_insights: ["Could not generate insights at this time."],
      recommended_tests: [],
      lifestyle_recommendations: [],
    };
  }
};