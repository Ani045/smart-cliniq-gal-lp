import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseSection = () => {
    const benefits = [
        {
            icon: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765971984/safety_r2ecxj.png',
            title: 'Highest Precision & Safety',
        },
        {
            icon: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765971983/physical-therapy_cj74sn.png',
            title: 'Faster Recovery',
        },
        {
            icon: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765971983/muscle-pain_rleidt.png',
            title: 'Minimal Pain & Discomfort',
        },
        {
            icon: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765971983/no-scars_gcxbxy.png',
            title: 'Virtually Scarless',
        },
        {
            icon: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765971984/Gemini_Generated_Image_w27g3ww27g3ww27g-removebg-preview_qhupwp.png',
            title: 'Lower Risk of Complications',
        },
    ];

    return (
        <section className="py-10 bg-white border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-800">
                        Why Choose Gallstone Surgery from{' '}
                        <span className="text-primary-500">Dr. Atul Peters?</span>
                    </h2>
                </motion.div>

                {/* Grid: 2 cols on mobile, 5 cols on desktop */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className={`flex flex-col items-center text-center p-4 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md hover:border-primary-200 transition-all ${idx === 4 ? 'col-span-2 lg:col-span-1 mx-auto w-1/2 lg:w-full' : ''}`}
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 mb-3 flex items-center justify-center">
                                <img
                                    src={benefit.icon}
                                    alt={benefit.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="font-semibold text-slate-700 text-xs md:text-sm leading-tight">
                                {benefit.title}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
