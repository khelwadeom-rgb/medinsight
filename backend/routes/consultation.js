import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import Consultation from '../models/Consultation.js';
import Report from '../models/Report.js';

const router = express.Router();

// @desc    Patient requests a consultation
// @route   POST /api/consultation/request
// @access  Private (Patient)
router.post('/request', protect, authorize('patient'), async (req, res) => {
    try {
        const { reportId } = req.body;

        if (!reportId) {
            return res.status(400).json({ error: 'Please provide a report ID' });
        }

        const report = await Report.findById(reportId);
        if (!report || report.userId.toString() !== req.user._id.toString()) {
            return res.status(404).json({ error: 'Report not found or not authorized' });
        }

        const existingConsultation = await Consultation.findOne({ reportId: reportId });
        if (existingConsultation) {
            return res.status(400).json({ error: 'Consultation already requested for this report' });
        }

        const consultation = await Consultation.create({
            patientId: req.user._id,
            reportId: reportId,
            status: 'pending'
        });

        res.status(201).json({ success: true, data: consultation });
    } catch (error) {
        console.error('Error requesting consultation:', error);
        res.status(500).json({ error: 'Failed to request consultation' });
    }
});

// @desc    Doctor gets all pending/in-progress consultations
// @route   GET /api/consultation/doctor
// @access  Private (Doctor)
router.get('/doctor', protect, authorize('doctor'), async (req, res) => {
    try {
        // Fetch consultations. Also populate patient and report details if needed.
        const consultations = await Consultation.find({
            $or: [{ status: 'pending' }, { doctorId: req.user._id }]
        })
            .populate('patientId', 'name email')
            .populate('reportId', 'fileName createdAt summary riskPrediction')
            .sort({ createdAt: -1 });

        res.json({ success: true, data: consultations });
    } catch (error) {
        console.error('Error fetching consultations:', error);
        res.status(500).json({ error: 'Failed to fetch consultations' });
    }
});

// @desc    Doctor responds to a consultation
// @route   POST /api/consultation/respond
// @access  Private (Doctor)
router.post('/respond', protect, authorize('doctor'), async (req, res) => {
    try {
        const { consultationId, notes, recommendations, status } = req.body;

        if (!consultationId || !notes) {
            return res.status(400).json({ error: 'Please provide consultationId and notes' });
        }

        let consultation = await Consultation.findById(consultationId);
        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        consultation.doctorId = req.user._id;
        consultation.notes = notes;
        if (recommendations) consultation.recommendations = recommendations;
        if (status) consultation.status = status;
        else consultation.status = 'completed';

        await consultation.save();

        res.json({ success: true, data: consultation });
    } catch (error) {
        console.error('Error responding to consultation:', error);
        res.status(500).json({ error: 'Failed to respond to consultation' });
    }
});

export default router;
