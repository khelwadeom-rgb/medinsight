import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Clock, FileText, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const History = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('medinsight_token');
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const { data } = await axios.get("https://medinsight-tqg6.onrender.com/api/report/history", config);
                setReports(data);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to fetch history');
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) {
        return (
            <div className="flex-grow flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-medical-blue" />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-12 flex-grow flex flex-col">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Report History</h1>
                    <p className="text-slate-600">View your previously analyzed medical reports.</p>
                </div>
                <Link to="/upload" className="btn-primary text-sm py-2 px-4 shadow-sm">
                    New Analysis
                </Link>
            </div>

            {error ? (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex items-center gap-3">
                    <AlertCircle className="h-5 w-5" /> {error}
                </div>
            ) : reports.length === 0 ? (
                <div className="card p-12 text-center flex flex-col items-center">
                    <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <FileText className="h-8 w-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">No Reports Yet</h3>
                    <p className="text-slate-500 mb-6 max-w-sm">
                        You haven't uploaded and analyzed any medical reports yet.
                    </p>
                    <Link to="/upload" className="btn-primary">
                        Upload Your First Report
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {reports.map((report) => (
                        <div key={report._id} className="card p-6 hover:shadow-md transition-shadow duration-300">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-medical-light text-medical-blue rounded-xl flex-shrink-0">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900 line-clamp-1 break-all">
                                            {report.fileName}
                                        </h3>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {new Date(report.createdAt).toLocaleDateString()}
                                            </span>
                                            {report.abnormal_results?.length > 0 && (
                                                <span className="flex items-center gap-1 text-red-500 font-medium">
                                                    <AlertCircle className="h-4 w-4" /> {report.abnormal_results.length} Alerts
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    to="/dashboard"
                                    state={{ insights: report }}
                                    className="inline-flex items-center justify-center gap-1 px-4 py-2 border border-slate-200 hover:border-medical-blue text-slate-700 hover:text-medical-blue font-medium rounded-lg transition-colors bg-slate-50 hover:bg-medical-light/30 whitespace-nowrap"
                                >
                                    View Details
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
