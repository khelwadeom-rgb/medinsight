import React from 'react';

const ResultCard = ({ title, icon, items, isEmptyMessage, danger, highlight }) => {
    const isDanger = danger && items?.length > 0;

    return (
        <div className={`card p-6 h-full flex flex-col ${isDanger ? 'border-red-200 bg-red-50/30' : ''} ${highlight ? 'border-medical-light bg-medical-light/10' : ''}`}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                <div className={`p-2 rounded-lg ${isDanger ? 'bg-red-100 text-red-600' : 'bg-medical-light text-medical-blue'}`}>
                    {icon}
                </div>
                <h3 className={`font-semibold text-lg ${isDanger ? 'text-red-900' : 'text-slate-900'}`}>{title}</h3>
            </div>

            <div className="flex-grow">
                {!items || items.length === 0 ? (
                    <p className="text-slate-500 italic text-sm py-4 text-center">
                        {isEmptyMessage || `No ${title.toLowerCase()} detected in this report.`}
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {items.map((item, index) => (
                            <li key={index} className="flex gap-2">
                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDanger ? 'bg-red-500' : 'bg-medical-blue'}`}></span>
                                <span className="text-slate-700 leading-relaxed font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default ResultCard;
