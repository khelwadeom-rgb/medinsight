import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import Tesseract from 'tesseract.js';

import { protect } from '../middleware/auth.js';
import Report from '../models/Report.js';
import { analyzeMedicalText } from '../aiAnalyzer.js';
import { generateMedicalReasoning } from '../services/medicalReasoning.js';
import { calculateRiskPrediction } from '../services/riskPrediction.js';
import { generateDoctorSummary } from '../services/doctorSummary.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed!'), false);
        }
    }
});

/**
 * OCR fallback for scanned PDFs
 */
async function extractTextWithOCR(buffer) {

    console.log('⚠️ Running OCR because PDF text extraction failed...');

    const result = await Tesseract.recognize(buffer, 'eng', {
        logger: m => console.log(m)
    });

    return result.data.text;
}


// Get user's past reports
router.get('/history', protect, async (req, res) => {
    try {

        const reports = await Report
            .find({ userId: req.user._id })
            .sort({ createdAt: -1 });

        res.json(reports);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Failed to fetch report history'
        });

    }
});


// Upload & Analyze PDF Report
router.post('/upload', protect, upload.single('report'), async (req, res) => {

    console.log(`--- New Upload from ${req.user.email} ---`);

    try {

        if (!req.file) {

            return res.status(400).json({
                error: 'No file uploaded'
            });

        }

        console.log(`Received file: ${req.file.originalname}`);

        // Extract text from PDF
        const pdfData = await pdfParse(req.file.buffer);

        let extractedText = pdfData.text;

        // If PDF text is empty → use OCR
        if (!extractedText || extractedText.trim().length < 20) {

            extractedText = await extractTextWithOCR(req.file.buffer);

        }

        if (!extractedText || extractedText.trim().length === 0) {

            return res.status(400).json({
                error: 'Failed to extract readable text from report'
            });

        }

        console.log(`Extracted text length: ${extractedText.length}`);


        // Base AI Analysis
        const analysisResult = await analyzeMedicalText(extractedText);

        const bloodTests = analysisResult.bloodTests || {};
        const abnormalResults = analysisResult.abnormal_results || [];


        // Advanced AI Services
        const [medicalReasoning, riskPrediction, doctorSummary] = await Promise.all([

            generateMedicalReasoning(extractedText, bloodTests),

            calculateRiskPrediction(extractedText, bloodTests, abnormalResults),

            generateDoctorSummary(extractedText)

        ]);


        // Save to database
        const newReport = await Report.create({

            userId: req.user._id,
            fileName: req.file.originalname,

            diseases: analysisResult.diseases,
            medications: analysisResult.medications,
            allergies: analysisResult.allergies,

            abnormal_results: analysisResult.abnormal_results,

            summary: analysisResult.summary,

            bloodTests: bloodTests,

            doctorSummary: doctorSummary,

            riskPrediction: riskPrediction,

            medicalReasoning: medicalReasoning

        });


        res.status(201).json({

            success: true,
            data: newReport

        });

    } catch (error) {

        console.error('Error processing report:', error);

        res.status(500).json({

            error: 'An error occurred while processing the report',
            details: error.message

        });

    }

});


// Emergency route
router.get('/emergency/:id', async (req, res) => {

    try {

        const report = await Report
            .findById(req.params.id)
            .populate('userId', 'name bloodGroup emergencyContact');

        if (!report) {

            return res.status(404).json({
                error: 'Emergency record not found'
            });

        }

        const emergencyData = {

            patientName: report.userId?.name || 'Unknown',

            bloodGroup: report.userId?.bloodGroup || 'Not Specified',

            emergencyContact: report.userId?.emergencyContact || 'Not Specified',

            diseases: report.diseases || [],

            allergies: report.allergies || [],

            medications: report.medications || [],

            reportDate: report.createdAt

        };

        res.json(emergencyData);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Failed to fetch emergency data'
        });

    }

});

export default router;