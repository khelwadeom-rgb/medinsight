import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Zap, FileText } from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: <FileText className="h-6 w-6 text-medical-blue" />,
            title: "PDF Extraction",
            description: "Upload any standard medical report securely via PDF."
        },
        {
            icon: <Zap className="h-6 w-6 text-medical-blue" />,
            title: "Instant AI Analysis",
            description: "Our AI processes standard medical terminology instantly."
        },
        {
            icon: <ShieldCheck className="h-6 w-6 text-medical-blue" />,
            title: "Private & Secure",
            description: "Your files are processed in memory and never stored."
        }
    ];

    return (
        <div className="flex-grow flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex-grow flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-medical-light text-medical-blue text-sm font-semibold mb-8 mx-auto">
                    <Activity className="h-4 w-4" />
                    <span>Next-Generation Healthcare AI</span>
                </div>

                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                    Understand your health <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-cyan-500">
                        in seconds.
                    </span>
                </h1>

                <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Upload your medical report and let our AI extract critical insights—diseases, medications, allergies, and abnormal test results—instantly.
                </p>

                <div className="flex justify-center flex-col sm:flex-row gap-4">
                    <Link
                        to="/upload"
                        className="btn-primary flex items-center justify-center gap-2 text-lg shadow-blue-500/30"
                    >
                        <Activity className="h-5 w-5" />
                        Upload Report Now
                    </Link>
                    <a
                        href="#features"
                        className="px-6 py-3 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
                    >
                        Learn More
                    </a>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="w-full bg-white border-t border-slate-200 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900">How MedInsight Works</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 text-center px-4">
                        {features.map((feature, idx) => (
                            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                                <div className="w-14 h-14 bg-medical-light rounded-xl flex items-center justify-center mx-auto mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
