import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeft,
    Download,
    CheckCircle2,
    Zap,
    QrCode,
    Copy,
    Printer,
    Save
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import MedLens from '../components/MedLens';
import XrayResultCard from '../components/XrayResultCard';

const Dashboard = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const insights = location.state?.insights;

    // Protect route if accessed without analyzing a file
    useEffect(() => {
        if (!insights) {
            navigate('/upload');
        }
    }, [insights, navigate]);

    if (!insights) return null; // Prevent rendering errors before redirect

    const emergencyUrl = `${window.location.origin}/emergency/${insights._id}`;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(emergencyUrl);
        alert('Emergency link copied to clipboard!');
    };

    const handleDownloadQR = () => {
        const svg = document.getElementById('emergency-qr-code');
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL('image/png');
            const downloadLink = document.createElement('a');
            downloadLink.download = 'LifeQR-Emergency-Card.png';
            downloadLink.href = `${pngFile}`;
            downloadLink.click();
        };
        img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    };

    const isXray = insights?.xrayImage ? true : false;

    return (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 flex-grow flex flex-col animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <Link to={isXray ? "/xray-analysis" : "/upload"} className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-medical-blue transition-colors mb-3">
                        <ArrowLeft className="h-4 w-4" /> Back to Upload
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        {isXray ? "X-Ray Analysis Results" : "Analysis Results"}
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold uppercase tracking-wider">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                        </span>
                    </h1>
                    <p className="text-slate-600 mt-2">Here are the key insights extracted from your document.</p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => window.print()}
                        className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium shadow-sm"
                    >
                        <Download className="h-4 w-4" /> Export to PDF
                    </button>
                </div>
            </div>

            {isXray ? (
                /* ------------------- X-RAY DASHBOARD VIEW ------------------- */
                <div className="w-full">
                    <XrayResultCard analysis={insights.xrayAnalysis} />
                </div>
            ) : (
                /* ------------------- PDF REPORT DASHBOARD VIEW ------------------- */
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Emergency Health QR Card (LifeQR) */}
                    <div className="lg:col-span-1 border-2 border-red-500 bg-white rounded-2xl p-6 shadow-xl flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-red-600"></div>
                        <div className="bg-red-50 text-red-600 p-3 rounded-full mb-4 mt-2">
                            <QrCode className="h-8 w-8" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-1">LifeQR System</h2>
                        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                            Emergency responders can scan this code to instantly access your critical health information.
                        </p>

                        <div className="bg-white p-3 border-2 border-slate-100 rounded-2xl shadow-sm mb-6 inline-block">
                            <QRCodeSVG
                                id="emergency-qr-code"
                                value={emergencyUrl}
                                size={160}
                                level={"H"}
                                fgColor={"#0f172a"}
                                imageSettings={{
                                    src: "/vite.svg", // Using default logo as placeholder, theoretically MedInsight logo
                                    excavate: true,
                                    width: 24,
                                    height: 24,
                                }}
                            />
                        </div>

                        <div className="flex flex-col w-full gap-3 mt-auto">
                            <button
                                onClick={handleDownloadQR}
                                className="w-full py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors font-medium flex items-center justify-center gap-2 text-sm shadow-sm"
                            >
                                <Save className="h-4 w-4" /> Download QR
                            </button>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => window.print()}
                                    className="py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors font-medium flex items-center justify-center gap-2 text-sm"
                                >
                                    <Printer className="h-4 w-4" /> Print
                                </button>
                                <button
                                    onClick={handleCopyLink}
                                    className="py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors font-medium flex items-center justify-center gap-2 text-sm"
                                >
                                    <Copy className="h-4 w-4" /> Copy Link
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        {/* AI Summary Banner (Bonus Feature) */}
                        <div className="mb-8 bg-gradient-to-r from-medical-dark to-medical-blue rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Zap className="h-32 w-32" />
                            </div>
                            <div className="relative z-10 max-w-3xl">
                                <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                                    <Zap className="h-5 w-5 text-yellow-300" /> AI Report Summary
                                </h2>
                                <p className="text-medical-light text-base leading-relaxed opacity-90">
                                    {insights.summary ? insights.summary : `Based on the uploaded analysis, this report highlights several critical markers, including ${insights.diseases?.length || 0} diagnosed conditions and ${insights.medications?.length || 0} noted medications.`}
                                </p>
                                {insights.abnormal_results?.length > 0 && <p className="font-semibold text-white mt-2">Please review the abnormal test results highlighted below.</p>}
                            </div>
                        </div>

                        {/* Report Cards Grid */}
                        <MedLens insights={insights} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
