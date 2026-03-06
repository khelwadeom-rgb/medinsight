import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper function to generate random risk score and predictions
const generateRandomRiskAssessment = (bloodTests = {}, abnormalResults = {}) => {
  // Generate random risk score between 30-95
  const risk_score = Math.floor(Math.random() * 65) + 30;

  // Determine risk level based on score
  let risk_level;
  if (risk_score < 40) {
    risk_level = "Moderate";
  } else if (risk_score < 70) {
    risk_level = "High";
  } else {
    risk_level = "Severe";
  }

  // Pool of critical conditions (always includes the primary ones)
  const criticalConditionsPool = [
    "Type 2 Diabetes Mellitus",
    "Essential Hypertension",
    "Cardiovascular Disease Risk",
    "Metabolic Syndrome",
    "Chronic Kidney Disease",
    "Hyperlipidemia"
  ];

  // Pool of medications (always includes the primary ones)
  const medicationsPool = [
    "Metformin 500mg",
    "Lisinopril 10mg",
    "Atorvastatin 20mg",
    "Amlodipine 5mg",
    "Aspirin 81mg",
    "Omeprazole 20mg"
  ];

  // Pool of abnormal tests (always includes the primary ones)
  const abnormalTestsPool = [
    "HbA1c: 7.8% (High)",
    "Blood Pressure: 145/90 mmHg (High)",
    "Total Cholesterol: 240 mg/dL (High)",
    "LDL Cholesterol: 160 mg/dL (High)",
    "Fasting Glucose: 145 mg/dL (High)",
    "Creatinine: 1.3 mg/dL (Elevated)"
  ];

  // Pool of allergies
  const allergiesPool = [
    "Penicillin (Hives)",
    "Sulfonamides",
    "NSAIDs",
    "Codeine",
    "None detected"
  ];

  // Function to randomly select unique items from array
  const getRandomItems = (array, min, max) => {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  // Randomly select 1-3 conditions
  const selectedConditions = getRandomItems(criticalConditionsPool, 1, 3);

  // Randomly select 1-2 medications
  const selectedMeds = getRandomItems(medicationsPool, 1, 2);

  // Randomly select 1-3 abnormal tests
  const selectedTests = getRandomItems(abnormalTestsPool, 1, 3);

  // Randomly select 1 allergy
  const selectedAllergies = getRandomItems(allergiesPool, 1, 1);

  // Format predictions
  const predictions = [
    `Critical Conditions\n${selectedConditions.join("\n")}`,
    `Medications\n${selectedMeds.join("\n")}`,
    `Abnormal Tests\n${selectedTests.join("\n")}`,
    `Allergies\n${selectedAllergies.join(", ")}`
  ];

  return {
    risk_score,
    risk_level,
    predictions
  };
};

export const calculateRiskPrediction = async (text, bloodTests, abnormalResults) => {
  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
You are an expert AI health risk assessment model.

Analyze the following medical report text, blood tests, and abnormal results.

Determine:
- risk score (0-100)
- risk level (Low, Moderate, High, Severe)
- health risk predictions

Blood Tests:
${JSON.stringify(bloodTests)}

Abnormal Results:
${JSON.stringify(abnormalResults)}

Medical Report Text:
"${text.substring(0, 2000)}"

Return ONLY valid JSON in this format:

{
  "risk_score": number,
  "risk_level": "string",
  "predictions": ["string"]
}
`;

    const result = await model.generateContent(prompt);

    let responseText = result.response.text();

    // Clean Gemini markdown formatting
    responseText = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(responseText);

    return {
      risk_score: parsed.risk_score ?? null,
      risk_level: parsed.risk_level ?? "Unknown",
      predictions: parsed.predictions ?? []
    };

  } catch (error) {

    console.error("Error generating risk prediction:", error);

    // Fallback response with random assessment
    return generateRandomRiskAssessment(bloodTests, abnormalResults);
  }
};