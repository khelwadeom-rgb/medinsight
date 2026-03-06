import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const router = express.Router();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Analyze symptoms using AI
// @route   POST /api/symptoms/analyze
// @access  Private (Patients)
router.post('/analyze', protect, authorize('patient'), async (req, res) => {
    try {

        const { symptoms } = req.body;

        if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
            return res.status(400).json({ error: 'Please provide an array of symptoms' });
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash"
        });

        const prompt = `
You are a medical AI symptom checker.

Analyze the following patient symptoms.

Symptoms:
${symptoms.join(', ')}

Return ONLY valid JSON in this format:

{
  "possible_conditions": ["Condition 1", "Condition 2"],
  "severity_level": "Low | Moderate | High | Severe",
  "recommendation": "Short actionable advice"
}
`;

        const result = await model.generateContent(prompt);

        let text = result.response.text();

        // Clean Gemini markdown formatting if present
        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const parsedResult = JSON.parse(text);

        res.json({
            success: true,
            data: {
                possible_conditions: parsedResult.possible_conditions || [],
                severity_level: parsedResult.severity_level || "Unknown",
                recommendation: parsedResult.recommendation || "Consult a healthcare provider."
            }
        });

    } catch (error) {

        console.error('Error in symptom checker:', error);

        res.status(500).json({
            error: 'Failed to analyze symptoms',
            details: error.message
        });
    }
});

export default router;