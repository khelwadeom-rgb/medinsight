import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    fileName: {
        type: String,
        required: true
    },
    diseases: {
        type: [String],
        default: []
    },
    medications: {
        type: [String],
        default: []
    },
    allergies: {
        type: [String],
        default: []
    },
    abnormal_results: {
        type: [String],
        default: []
    },
    summary: {
        type: String,
        default: ''
    },
    bloodTests: {
        glucose: { type: Number, default: null },
        cholesterol: { type: Number, default: null },
        hemoglobin: { type: Number, default: null },
        bloodPressure: { type: String, default: null }
    },
    doctorSummary: {
        type: String,
        default: ''
    },
    riskPrediction: {
        risk_score: { type: Number, default: null },
        risk_level: { type: String, default: 'Low' },
        predictions: { type: [String], default: [] }
    },
    medicalReasoning: {
        diagnosis_insights: { type: [String], default: [] },
        recommended_tests: { type: [String], default: [] },
        lifestyle_recommendations: { type: [String], default: [] }
    },
    xrayImage: {
        type: String, // String path for the file or Base64 URI
        default: null
    },
    xrayAnalysis: {
        condition: { type: String, default: null },
        severity: { type: String, default: null },
        observations: { type: [String], default: [] },
        recommendation: { type: String, default: null }
    }
}, {
    timestamps: true
});

const Report = mongoose.model('Report', reportSchema);
export default Report;
