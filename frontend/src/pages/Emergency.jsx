import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ShieldAlert, AlertTriangle, Activity, Pill, User, Phone, Loader2, ArrowLeft } from 'lucide-react';

const Emergency = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEmergencyData = async () => {
            try {
                const response = await axios.get("https://medinsight-tqg6.onrender.com/api/report/emergency/${id}");
                setData(response.data);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to load emergency data');
            } finally {
                setLoading(false);
            }
        };

        fetchEmergencyData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="h-10 w-10 text-red-600 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                    <ShieldAlert className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Record Not Found</h1>
                    <p className="text-slate-600 mb-6">{error}</p>
                    <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Return Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
            <div className="max-w-2xl mx-auto">
                {/* Emergency Header */}
                <div className="bg-red-600 text-white p-6 rounded-t-2xl flex flex-col items-center text-center shadow-md relative overflow-hidden">
                    <div className="absolute opacity-10 -right-4 -top-4">
                        <Activity className="h-32 w-32" />
                    </div>
                    <ShieldAlert className="h-12 w-12 mb-3 relative z-10 animate-pulse" />
                    <h1 className="text-2xl sm:text-3xl font-black tracking-wider mb-1 relative z-10">EMERGENCY MEDICAL INFO</h1>
                    <p className="text-red-100 font-medium relative z-10 text-sm sm:text-base">For use by medical professionals only</p>
                </div>

                {/* Patient Info Card */}
                <div className="bg-white p-6 md:p-8 shadow-md border-x border-b border-slate-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                                <User className="h-4 w-4" /> Patient Name
                            </p>
                            <p className="text-2xl font-bold text-slate-900">{data.patientName}</p>
                        </div>
                        <div className="md:text-right">
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Blood Group</p>
                            <p className="text-3xl font-black text-red-600">
                                {data.bloodGroup || 'Not Specified'}
                            </p>
                        </div>
                    </div>

                    <div className="w-full h-px bg-slate-200 mb-8" />

                    <div className="space-y-6">
                        {/* Allergies (Red) */}
                        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                            <h2 className="flex items-center gap-2 font-bold text-red-800 text-lg mb-3">
                                <AlertTriangle className="h-5 w-5" /> Critical Allergies
                            </h2>
                            {data.allergies?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {data.allergies.map((a, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-red-100 text-red-800 border border-red-200 rounded-lg font-bold shadow-sm">
                                            {a}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-slate-600 font-medium italic">No known allergies</p>
                            )}
                        </div>

                        {/* Medical Conditions (Yellow/Orange) */}
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                            <h2 className="flex items-center gap-2 font-bold text-amber-900 text-lg mb-3">
                                <Activity className="h-5 w-5 text-amber-700" /> Medical Conditions
                            </h2>
                            {data.diseases?.length > 0 ? (
                                <ul className="space-y-2">
                                    {data.diseases.map((d, i) => (
                                        <li key={i} className="flex items-start gap-2 text-amber-900 bg-white p-3 rounded-lg border border-amber-100 shadow-sm font-medium">
                                            <span className="h-2 w-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                                            <span>{d}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-600 font-medium italic">No known conditions</p>
                            )}
                        </div>

                        {/* Medications (Blue) */}
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                            <h2 className="flex items-center gap-2 font-bold text-blue-900 text-lg mb-3">
                                <Pill className="h-5 w-5 text-blue-700" /> Current Medications
                            </h2>
                            {data.medications?.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {data.medications.map((m, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-blue-100 text-blue-800 border border-blue-200 rounded-lg font-medium shadow-sm">
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-slate-600 font-medium italic">No known medications</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-slate-900 text-white p-6 rounded-b-2xl shadow-md flex flex-col md:flex-row items-center justify-between gap-4 mt-1">
                    <div className="flex items-center gap-3">
                        <div className="bg-slate-800 p-3 rounded-full">
                            <Phone className="h-6 w-6 text-green-400" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-0.5">Emergency Contact</p>
                            <p className="text-xl font-bold">{data.emergencyContact || 'Not Specified'}</p>
                        </div>
                    </div>
                    {data.emergencyContact && data.emergencyContact !== 'Not Specified' && (
                        <a
                            href={`tel:${data.emergencyContact}`}
                            className="w-full md:w-auto text-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-colors shadow-sm"
                        >
                            Call Now
                        </a>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Emergency;
