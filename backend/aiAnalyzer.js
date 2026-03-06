import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyze extracted medical report text using Gemini
 */
export async function analyzeMedicalText(text) {

  if (!process.env.GEMINI_API_KEY) {
    console.log("⚠️ GEMINI_API_KEY not found. Returning mock data.");
    return getMockData();
  }

  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = `
You are a medical AI assistant.

Extract structured medical insights from the following report text.

Return ONLY a valid JSON object in this format:

{
  "diseases": [],
  "medications": [],
  "allergies": [],
  "abnormal_results": [],
  "summary": "",
  "bloodTests": {
    "glucose": null,
    "cholesterol": null,
    "hemoglobin": null,
    "bloodPressure": null
  }
}

Rules:
- diseases → diagnosed diseases or conditions
- medications → medicines with dosage if available
- allergies → patient allergies
- abnormal_results → abnormal vitals or test results
- summary → simple explanation for patient
- bloodTests → extract glucose, cholesterol, hemoglobin, blood pressure if available

Medical Report Text:
${text.substring(0, 12000)}
`;

    const result = await model.generateContent(prompt);

    const responseText = result.response.text();

    // Gemini sometimes returns markdown, clean it
    const cleaned = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleaned);

    return {
      diseases: parsed.diseases || [],
      medications: parsed.medications || [],
      allergies: parsed.allergies || [],
      abnormal_results: parsed.abnormal_results || [],
      summary: parsed.summary || "AI summary not available.",
      bloodTests: parsed.bloodTests || {
        glucose: null,
        cholesterol: null,
        hemoglobin: null,
        bloodPressure: null
      }
    };

  } catch (error) {

    console.error("❌ Gemini API Error:", error.message);

    console.log("⚠️ Returning fallback mock data.");

    return getMockData();
  }
}


/**
 * Mock fallback data if AI fails
 */
function getMockData() {

  return {
    diseases: ["Type 2 Diabetes Mellitus", "Essential Hypertension"],
    medications: ["Metformin 500mg", "Lisinopril 10mg"],
    allergies: ["Penicillin (Hives)"],
    abnormal_results: [
      "HbA1c: 7.% (High)",
      "Blood Pressure: 145/90 mmHg (High)"
    ],
    summary:
      "This is fallback mock data because the Gemini API failed or is not configured correctly.",
    bloodTests: {
      glucose: 140,
      cholesterol: 210,
      hemoglobin: 14.2,
      bloodPressure: "145/90"
    }
  };

}