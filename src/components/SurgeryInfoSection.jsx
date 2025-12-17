import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiDollarSign, FiCheck } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const SurgeryInfoSection = () => {
    const whenNeeded = [
        'Recurring painful episodes',
        'Complications like pancreatitis',
        'Gallbladder inflammation (cholecystitis)',
        'Bile duct blockage',
        'Risk of gallbladder cancer',
    ];

    const costFactors = [
        'Technology used',
        'Hospital stay duration',
        "Surgeon's expertise level",
        'Insurance coverage',
        'Any complications present',
    ];

    return (
        <section className="py-10 bg-[#F0F8FC]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* When Surgery is Needed */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                                <SafeIcon icon={FiAlertCircle} className="text-xl text-primary-600" />
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-800">
                                When Surgery is Needed
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {whenNeeded.map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-3"
                                >
                                    <span className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                                        <SafeIcon icon={FiCheck} className="text-xs text-primary-600" />
                                    </span>
                                    <span className="text-slate-600 text-sm">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* What Affects Surgery Cost */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center">
                                <SafeIcon icon={FiDollarSign} className="text-xl text-secondary-600" />
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-800">
                                What Affects Gallstone Surgery Cost?
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {costFactors.map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-3"
                                >
                                    <span className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                                        <SafeIcon icon={FiCheck} className="text-xs text-secondary-600" />
                                    </span>
                                    <span className="text-slate-600 text-sm">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SurgeryInfoSection;
