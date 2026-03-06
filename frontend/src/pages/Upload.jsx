import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, File, AlertCircle, CheckCircle2, Loader2, X, ShieldCheck } from 'lucide-react';

const Upload = () => {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    // Handle Drag Events
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        setError(null);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelected(e.dataTransfer.files[0]);
        }
    };

    const handleFileInput = (e) => {
        setError(null);
        if (e.target.files && e.target.files[0]) {
            handleFileSelected(e.target.files[0]);
        }
    };

    const handleFileSelected = (selectedFile) => {
        if (selectedFile.type !== 'application/pdf') {
            setError('Please upload a valid PDF document.');
            setFile(null);
            return;
        }
        setFile(selectedFile);
    };

    // Simulated progress while waiting for real backend response
    useEffect(() => {
        let interval;
        if (isUploading) {
            interval = setInterval(() => {
                setUploadProgress((prev) => {
                    if (prev >= 95) return prev;
                    return prev + 5;
                });
            }, 500);
        } else {
            setUploadProgress(0);
        }
        return () => clearInterval(interval);
    }, [isUploading]);

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('report', file);

        try {
            // Pointing to the backend API running on port 5000
            console.log('Sending file to http://localhost:5000/api/report/upload...');
           const response = await axios.post('http://localhost:5000/api/report/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });

            console.log('Received response from server:', response.data);

            // Navigate to dashboard with analysis data
            if (response.data && response.data.success) {
                setUploadProgress(100);
                setTimeout(() => {
                    navigate('/dashboard', { state: { insights: response.data.data } });
                }, 500);
            } else {
                throw new Error("Invalid response format from server");
            }
        } catch (err) {
            console.error('Upload error:', err);
            // More robust error extraction from Axios response
            let errorMessage = 'Failed to analyze the document. Please ensure the backend is running.';
            if (err.response && err.response.data && err.response.data.error) {
                errorMessage = err.response.data.error;
            } else if (err.message) {
                errorMessage = err.message;
            }

            setError(errorMessage);
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto w-full px-4 py-12 flex-grow flex flex-col">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">Upload Medical Report</h1>
                <p className="text-slate-600">Securely upload your PDF to get instant AI-powered insights.</p>
            </div>

            <div className="card p-8 bg-white relative">
                {/* Upload Area */}
                {!isUploading ? (
                    <div
                        className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all duration-300 ${isDragging
                            ? 'border-medical-blue bg-medical-light/50'
                            : file
                                ? 'border-green-300 bg-green-50'
                                : 'border-slate-300 hover:border-medical-blue hover:bg-slate-50'
                            }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => !file && fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            autoFocus={true} /* Help keep focus trap somewhat */
                            className="hidden"
                            accept=".pdf,application/pdf"
                            onChange={handleFileInput}
                        />

                        {file ? (
                            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                                <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                    <File className="h-8 w-8" />
                                </div>
                                <h3 className="font-semibold text-slate-900 text-lg mb-1">{file.name}</h3>
                                <p className="text-sm text-slate-500 mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB • PDF Document</p>
                                <div className="flex gap-4 w-full">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleUpload(); }}
                                        className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2"
                                    >
                                        <UploadCloud className="h-5 w-5" /> Analyze Document
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                        className="p-2.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors"
                                        aria-label="Remove file"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center cursor-pointer pointer-events-none">
                                <div className="h-20 w-20 bg-medical-light/50 text-medical-blue rounded-full flex items-center justify-center mb-6">
                                    <UploadCloud className="h-10 w-10" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">Select a file or drag and drop</h3>
                                <p className="text-slate-500 mb-6 text-sm">PDF files up to 10MB</p>
                                <div className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg pointer-events-auto hover:bg-slate-50 transition-colors">
                                    Browse Files
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-medical-light rounded-full animate-ping opacity-75"></div>
                            <div className="relative bg-medical-blue text-white p-4 rounded-full shadow-lg">
                                <Loader2 className="h-10 w-10 animate-spin" />
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 mb-3">AI is analyzing your report</h3>
                        <p className="text-slate-500 max-w-sm mb-8">
                            Extracting diseases, medications, allergies, and checking for abnormal results. This might take a few seconds...
                        </p>

                        {/* Progress Bar Container */}
                        <div className="w-full max-w-md bg-slate-100 rounded-full h-2.5 mb-2 overflow-hidden">
                            <div
                                className="bg-medical-blue h-2.5 rounded-full transition-all duration-300 ease-out"
                                style={{ width: `${uploadProgress}%` }}
                            ></div>
                        </div>
                        <p className="text-sm font-medium text-medical-blue">{uploadProgress}% Complete</p>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-in slide-in-from-top-2">
                        <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold text-sm">Upload failed</h4>
                            <p className="text-sm mt-1">{error}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Security note */}
            <div className="mt-8 flex items-center justify-center gap-2 text-slate-500 text-sm">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                Your files are securely processed and are not retained on our servers.
            </div>
        </div>
    );
};

export default Upload;
