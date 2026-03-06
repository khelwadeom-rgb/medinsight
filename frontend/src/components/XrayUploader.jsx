import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';

const XrayUploader = ({ onUpload, isAnalyzing }) => {
    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);

    const onDrop = useCallback((acceptedFiles) => {
        const selectedFile = acceptedFiles[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/jpeg': ['.jpeg', '.jpg'],
            'image/png': ['.png']
        },
        maxFiles: 1
    });

    const handleClear = (e) => {
        e.stopPropagation(); // prevent opening file dialog
        setFile(null);
        setPreview(null);
    };

    const handleAnalyze = () => {
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div className="w-full">
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[320px] mb-6
                    ${isDragActive ? 'border-medical-blue bg-blue-50' : 'border-slate-300 hover:border-medical-blue hover:bg-slate-50 bg-white'}
                `}
            >
                <input {...getInputProps()} />

                {preview ? (
                    <div className="relative w-full max-w-sm">
                        <img
                            src={preview}
                            alt="X-Ray Preview"
                            className="w-full h-auto rounded-xl shadow-md border border-slate-200"
                        />
                        <button
                            onClick={handleClear}
                            className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 shadow-lg hover:bg-red-600 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-blue-50 text-medical-blue rounded-full flex items-center justify-center mb-4">
                            <UploadCloud className="w-10 h-10" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Upload X-Ray Image</h3>
                        <p className="text-slate-500 mb-6">Drag and drop your X-Ray here, or click to browse files.</p>
                        <div className="flex gap-4 text-sm text-slate-400 font-medium">
                            <span className="flex items-center gap-1.5"><ImageIcon className="w-4 h-4" /> JPG, JPEG, PNG</span>
                            <span>•</span>
                            <span>Up to 5MB</span>
                        </div>
                    </div>
                )}
            </div>

            <button
                onClick={handleAnalyze}
                disabled={!file || isAnalyzing}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-colors
                    ${file && !isAnalyzing
                        ? 'bg-medical-blue text-white hover:bg-medical-dark shadow-blue-500/30'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'}
                `}
            >
                {isAnalyzing ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Analyzing X-Ray...
                    </>
                ) : (
                    <>
                        <ImageIcon className="w-5 h-5" />
                        Analyze X-Ray
                    </>
                )}
            </button>
        </div>
    );
};

export default XrayUploader;
