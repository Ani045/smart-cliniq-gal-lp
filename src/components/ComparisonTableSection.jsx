import React from 'react';
import { motion } from 'framer-motion';

const ComparisonTableSection = () => {
    const comparisons = [
        { feature: 'Incision Size', traditional: 'Large 6-8" cut', robotic: '3-4 tiny 5mm cuts' },
        { feature: 'Technology', traditional: 'Manual surgery', robotic: 'Robotic-assisted' },
        { feature: 'Invasiveness', traditional: 'Highly invasive', robotic: 'Minimally invasive' },
        { feature: 'Precision', traditional: 'Limited', robotic: 'Superior control' },
        { feature: 'Pain Level', traditional: 'Weeks of pain', robotic: 'Minimal discomfort' },
        { feature: 'Hospital Stay', traditional: '3-5 days', robotic: 'Same day - 24hrs' },
        { feature: 'Recovery', traditional: '3-4 weeks', robotic: '5-7 days' },
        { feature: 'Scarring', traditional: 'Large visible', robotic: 'Nearly invisible' },
        { feature: 'Complications', traditional: 'Higher risk', robotic: 'Lower risk' },
        { feature: 'Overall Cost', traditional: 'Higher', robotic: 'Lower' },
    ];

    return (
        <section className="py-10 lg:py-14 bg-white">
            <div className="max-w-7xl mx-auto px-3 md:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-6"
                >
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-slate-800">
                        Benefits of <span className="text-primary-500">Robotic Treatment</span>
                    </h2>
                </motion.div>

                {/* Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                >
                    <table className="w-full text-[9px] md:text-sm">
                        {/* Table Header */}
                        <thead>
                            <tr className="bg-slate-100">
                                <th className="py-2 md:py-4 px-1 md:px-6 text-left font-bold text-slate-700">

                                </th>
                                <th className="py-2 md:py-4 px-1 md:px-6 text-center font-bold text-slate-600">
                                    Traditional
                                </th>
                                <th className="py-2 md:py-4 px-1 md:px-6 text-center font-bold text-primary-600 bg-primary-50">
                                    Robotic
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisons.map((row, idx) => (
                                <tr
                                    key={idx}
                                    className={`border-t border-slate-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                                >
                                    <td className="py-2 md:py-3 px-1 md:px-6 font-semibold text-slate-700">
                                        {row.feature}
                                    </td>
                                    <td className="py-2 md:py-3 px-1 md:px-6 text-center">
                                        <span className="inline-block px-1.5 md:px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-slate-600">
                                            {row.traditional}
                                        </span>
                                    </td>
                                    <td className="py-2 md:py-3 px-1 md:px-6 text-center bg-primary-50/30">
                                        <span className="inline-block px-1.5 md:px-3 py-1 bg-primary-500 text-white rounded-full font-medium">
                                            {row.robotic}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </section>
    );
};

export default ComparisonTableSection;
