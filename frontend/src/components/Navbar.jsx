import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, User, LogOut, Clock } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isAuthenticated = !!localStorage.getItem('medinsight_token');

    const handleLogout = () => {
        localStorage.removeItem('medinsight_token');
        localStorage.removeItem('medinsight_user');
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-medical-light p-2 rounded-lg group-hover:bg-medical-blue transition-colors duration-300">
                                <Activity className="h-6 w-6 text-medical-blue group-hover:text-white transition-colors duration-300" />
                            </div>
                            <span className="font-bold text-xl text-slate-900 tracking-tight">
                                Med<span className="text-medical-blue">Insight</span>
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            to="/"
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                        >
                            Home
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/upload"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/upload' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    Report Analysis
                                </Link>
                                <Link
                                    to="/xray-analysis"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/xray-analysis' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    X-Ray Analysis
                                </Link>
                                <Link
                                    to="/history"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/history' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> History</span>
                                </Link>
                                <Link
                                    to="/profile"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/profile' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Profile</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1.5"
                                >
                                    <LogOut className="w-4 h-4" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/login' ? 'text-medical-blue bg-medical-light/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-medical-blue text-white hover:bg-medical-dark shadow-sm"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
