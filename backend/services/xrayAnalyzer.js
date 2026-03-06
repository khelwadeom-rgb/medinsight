import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeXray = async (base64Image) => {
    try {

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash"
        });

        const prompt = `
You are a medical imaging AI assistant.

Analyze the given X-ray image and identify possible abnormalities.

Return ONLY valid JSON in this exact format:

{
  "condition": "string",
  "severity": "Mild | Moderate | Severe",
  "observations": ["string"],
  "recommendation": "string"
}
`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    mimeType: "image/jpeg",
                    data: base64Image
                }
            }
        ]);

        let text = result.response.text();

        // Clean Gemini markdown formatting if present
        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const parsed = JSON.parse(text);

        return {
            condition: parsed.condition || "Unknown",
            severity: parsed.severity || "Unknown",
            observations: parsed.observations || [],
            recommendation: parsed.recommendation || "Consult a radiologist."
        };

    } catch (error) {

        console.error("Error generating X-ray analysis:", error);

        return {
            condition: "Analysis Failed",
            severity: "Unknown",
            observations: ["The uploaded image could not be processed."],
            recommendation: "Please try uploading the image again."
        };
    }
};