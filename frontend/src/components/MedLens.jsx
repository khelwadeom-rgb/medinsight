import React from 'react';
import { AlertTriangle, Pill, Activity, ShieldAlert, Heart, Stethoscope } from 'lucide-react';

const MedLens = ({ insights }) => {
    if (!insights) return null;

    const {
        diseases = [],
        medications = [],
        allergies = [],
        abnormal_results = [],
        riskPrediction = null,
        doctorSummary = ""
    } = insights;

    return (
        <div className="space-y-6">
            {/* Header / Summary Card */}
            <div className="bg-gradient-to-r from-medical-blue to-teal-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
                    <Stethoscope size={160} />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                            AI Clinical Summary
                        </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold leading-relaxed">
                        {doctorSummary || "Patient report analyzed. Review specific clinical findings below."}
                    </h2>
                </div>
            </div>

            {/* Risk Prediction Banner (if available) */}
            {riskPrediction?.risk_level && (
                <div className={`p-4 rounded-xl border flex items-center justify-between shadow-sm ${riskPrediction.risk_level === 'Severe' ? 'bg-red-50 border-red-200 text-red-800' :
                        riskPrediction.risk_level === 'High' ? 'bg-orange-50 border-orange-200 text-orange-800' :
                            riskPrediction.risk_level === 'Moderate' ? 'bg-yellow-50 border-yellow-200 text-yellow-800' :
                                'bg-green-50 border-green-200 text-green-800'
                    }`}>
                    <div className="flex items-center gap-3">
                        <ShieldAlert className="h-6 w-6" />
                        <div>
                            <h3 className="font-bold text-lg">Risk Assessment: {riskPrediction.risk_level}</h3>
                            <p className="text-sm opacity-90">{riskPrediction.predictions?.join(', ')}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-3xl font-black">{riskPrediction.risk_score}</span>
                        <span className="text-sm opacity-80 block">/ 100</span>
                    </div>
                </div>
            )}

            {/* Grid of Clinical Findings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Critical Conditions */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4 text-slate-800 border-b border-slate-200 pb-3">
                        <Heart className="h-5 w-5 text-medical-blue" />
                        <h3 className="font-bold text-lg">Critical Conditions</h3>
                    </div>
                    {diseases.length > 0 ? (
                        <ul className="space-y-2">
                            {diseases.map((d, i) => (
                                <li key={i} className="flex items-start gap-2 text-slate-700 bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <span className="h-2 w-2 rounded-full bg-medical-blue mt-2 flex-shrink-0" />
                                    <span>{d}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-slate-500 italic">No critical conditions detected.</p>
                    )}
                </div>

                {/* Medications */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4 text-slate-800 border-b border-slate-200 pb-3">
                        <Pill className="h-5 w-5 text-teal-600" />
                        <h3 className="font-bold text-lg">Medications</h3>
                    </div>
                    {medications.length > 0 ? (
                        <ul className="space-y-2">
                            {medications.map((m, i) => (
                                <li key={i} className="flex items-start gap-2 text-slate-700 bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <span className="h-2 w-2 rounded-full bg-teal-600 mt-2 flex-shrink-0" />
                                    <span>{m}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-slate-500 italic">No medications detected.</p>
                    )}
                </div>

                {/* Abnormal Tests */}
                <div className="bg-red-50 border border-red-100 rounded-xl p-5 shadow-sm md:col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4 text-red-800 border-b border-red-100 pb-3">
                        <Activity className="h-5 w-5" />
                        <h3 className="font-bold text-lg">Abnormal Tests</h3>
                    </div>
                    {abnormal_results.length > 0 ? (
                        <ul className="space-y-2">
                            {abnormal_results.map((r, i) => (
                                <li key={i} className="flex items-start gap-2 text-red-700 bg-white p-3 rounded-lg border border-red-50 shadow-sm">
                                    <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0 text-red-500" />
                                    <span className="font-medium">{r}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-green-600 font-medium flex items-center gap-1">
                            All test results appear normal.
                        </p>
                    )}
                </div>

                {/* Allergies */}
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 shadow-sm md:col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4 text-orange-800 border-b border-orange-100 pb-3">
                        <ShieldAlert className="h-5 w-5" />
                        <h3 className="font-bold text-lg">Allergies</h3>
                    </div>
                    {allergies.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {allergies.map((a, i) => (
                                <span key={i} className="px-3 py-1.5 bg-orange-100 text-orange-800 border border-orange-200 rounded-lg text-sm font-medium shadow-sm">
                                    {a}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-500 italic">No known allergies.</p>
                    )}
                </div>

            </div>
        </div>
    );
};

export default MedLens;
