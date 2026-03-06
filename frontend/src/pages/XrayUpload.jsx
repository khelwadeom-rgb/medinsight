import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import XrayUploader from '../components/XrayUploader';
import { Shield, FastForward, Activity } from 'lucide-react';

const XrayUpload = () => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const navigate = useNavigate();

    const handleUpload = async (file) => {
        setIsAnalyzing(true);
        const formData = new FormData();
        formData.append('image', file);

        try {
            const token = localStorage.getItem('medinsight_token');
            const response = await axios.post(
                'https://medinsight-tqg6.onrender.com/api/xray/analyze',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            // Navigate to dashboard and pass the new report insights
            navigate('/dashboard', { state: { insights: response.data.data } });
        } catch (error) {
            console.error('Upload Error:', error);
            alert('Failed to analyze X-ray: ' + (error.response?.data?.error || error.message));
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto w-full px-4 py-12 flex-grow flex flex-col justify-center animate-in fade-in duration-500">
            <div className="text-center mb-12">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-medical-blue bg-blue-50 border border-blue-100 rounded-full">
                    POWERED BY MEDINSIGHT VISION
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
                    AI X-Ray <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-medical-dark">Analysis</span>
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Instantly screen radiological images for abnormalities such as pneumonia or structural damage utilizing state-of-the-art vision models.
                </p>
            </div>

            <div className="card bg-white p-8 md:p-10 shadow-xl border border-slate-100 flex flex-col md:flex-row gap-10 items-center max-w-4xl mx-auto w-full">

                {/* Upload Section */}
                <div className="w-full md:w-1/2">
                    <XrayUploader onUpload={handleUpload} isAnalyzing={isAnalyzing} />
                </div>

                {/* Info Section */}
                <div className="w-full md:w-1/2 space-y-8">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                            <Activity className="h-6 w-6 text-medical-blue" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Deep Vision Detection</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">Advanced neural networks identify opacities, fractures, and anomalies missed by the naked eye.</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                            <FastForward className="h-6 w-6 text-medical-blue" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Instant Results</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">Receive condition mapping, severities, and AI-driven clinical recommendations within seconds.</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center flex-shrink-0">
                            <Shield className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Secure Processing</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">All uploaded imaging data is securely processed in memory and encrypted for HIPAA compliance.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default XrayUpload;
