import React from 'react';
import { AlertCircle, Activity, Stethoscope, Search, CheckCircle2 } from 'lucide-react';

const XrayResultCard = ({ analysis }) => {
    if (!analysis) return null;

    const { condition, severity, observations, recommendation } = analysis;

    // Determine severity coloring
    let severityColor = "bg-green-100 text-green-700 border-green-200";
    if (severity?.toLowerCase().includes("moderate")) {
        severityColor = "bg-orange-100 text-orange-700 border-orange-200";
    } else if (severity?.toLowerCase().includes("high") || severity?.toLowerCase().includes("severe")) {
        severityColor = "bg-red-100 text-red-700 border-red-200";
    }

    return (
        <div className="w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-medical-dark to-medical-blue p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                        <Activity className="h-6 w-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">AI X-Ray Analysis</h2>
                        <p className="text-medical-light text-sm opacity-90">Vision-based radiological screening</p>
                    </div>
                </div>
                {condition && condition !== "Analysis Failed" && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">
                        <CheckCircle2 className="h-4 w-4 text-green-300" />
                        Analysis Complete
                    </div>
                )}
            </div>

            <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Primary Finding */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-4">
                            <AlertCircle className="w-5 h-5 text-slate-400" />
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Detected Condition</h3>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 mb-3">{condition || "No specific condition detected"}</p>

                        {severity && (
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${severityColor}`}>
                                {severity} Severity
                            </span>
                        )}
                    </div>

                    {/* Recommendation */}
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <div className="flex items-center gap-2 mb-4">
                            <Stethoscope className="w-5 h-5 text-medical-blue" />
                            <h3 className="text-sm font-bold text-medical-blue uppercase tracking-wider">AI Recommendation</h3>
                        </div>
                        <p className="text-lg font-medium text-slate-800 leading-relaxed">
                            {recommendation || "Consult with a healthcare professional for a complete diagnosis."}
                        </p>
                    </div>
                </div>

                {/* Observations */}
                {observations && observations.length > 0 && (
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Search className="w-5 h-5 text-slate-400" />
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Key Radiological Observations</h3>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {observations.map((obs, index) => (
                                <li key={index} className="flex items-start gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                                    <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-medical-blue flex-shrink-0"></div>
                                    <span className="text-slate-700 text-sm leading-relaxed">{obs}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default XrayResultCard;
