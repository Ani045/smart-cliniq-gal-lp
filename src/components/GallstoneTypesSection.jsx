import React from 'react';
import { motion } from 'framer-motion';

const GallstoneTypesSection = () => {
    const types = [
        {
            title: 'Cholesterol Stones',
            description: 'Most common type, formed from excess cholesterol in bile',
            color: 'bg-primary-50 border-primary-200 text-primary-700',
        },
        {
            title: 'Pigment Stones',
            description: 'Formed from excess bilirubin, smaller and darker',
            color: 'bg-primary-50 border-primary-200 text-primary-700',
        },
        {
            title: 'Mixed Stones',
            description: 'Combination of cholesterol and pigment components',
            color: 'bg-primary-50 border-primary-200 text-primary-700',
        },
    ];

    return (
        <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {/* Left - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
                            Types of <span className="text-primary-500">Gallstones</span>
                        </h2>

                        <div className="space-y-4">
                            {types.map((type, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    className={`p-4 rounded-xl border-2 ${type.color}`}
                                >
                                    <h3 className="font-bold text-base mb-1">{type.title}</h3>
                                    <p className="text-sm opacity-80">{type.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center"
                    >
                        <img
                            src="https://res.cloudinary.com/damfndmrm/image/upload/v1765972821/Gemini_Generated_Image_qk5wvzqk5wvzqk5w_otsjkr.png"
                            alt="Types of Gallstones"
                            className="max-w-sm w-full rounded-2xl shadow-lg"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default GallstoneTypesSection;
