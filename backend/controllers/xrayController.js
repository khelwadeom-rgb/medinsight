import Report from '../models/Report.js';
import { analyzeXray } from '../services/xrayAnalyzer.js';

// @desc    Upload & Analyze X-Ray Image
// @route   POST /api/xray/analyze
// @access  Private
export const uploadAndAnalyzeXray = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file uploaded' });
        }

        // The image is coming in via multer memory storage
        const base64Image = req.file.buffer.toString('base64');
        const mimeType = req.file.mimetype; // e.g., 'image/jpeg'
        const base64URI = `data:${mimeType};base64,${base64Image}`;

        console.log(`⏳ Calling AI Vision Analyzer for X-Ray...`);
        const analysisResult = await analyzeXray(base64Image);

        console.log('⏳ Saving X-Ray analysis to database...');
        // Create a new report exclusively for the X-Ray
        const newReport = await Report.create({
            userId: req.user._id,
            fileName: req.file.originalname,
            xrayImage: base64URI,
            xrayAnalysis: analysisResult,
            // X-Rays might not trigger standard text analysis stats
            summary: "X-Ray Image Analysis completed. See X-Ray details."
        });

        res.status(201).json({
            success: true,
            data: newReport
        });

    } catch (error) {
        console.error('Error processing X-Ray:', error);
        res.status(500).json({
            error: 'An error occurred while processing the X-Ray image',
            details: error.message
        });
    }
};
