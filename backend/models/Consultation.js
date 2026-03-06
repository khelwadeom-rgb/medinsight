import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        required: false, // Initially null when requested by patient
        ref: 'User'
    },
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    reportId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Report'
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    notes: {
        type: String,
        default: ''
    },
    recommendations: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
});

const Consultation = mongoose.model('Consultation', consultationSchema);
export default Consultation;
