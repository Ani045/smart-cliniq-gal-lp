import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const MidCtaSection = () => {
    const scrollToForm = () => {
        const formElement = document.querySelector('#booking-form');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' });
            // Focus on first input after scroll
            setTimeout(() => {
                const firstInput = formElement.querySelector('input');
                if (firstInput) firstInput.focus();
            }, 500);
        }
    };

    return (
        <section className="py-10 bg-gradient-to-r from-primary-600 to-primary-700">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                            Don't wait! Get expert gallbladder care today.
                        </h3>
                        <p className="text-white/70 text-sm md:text-base">
                            Book a consultation with Dr. Atul Peters
                        </p>
                    </div>
                    <motion.button
                        onClick={scrollToForm}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-primary-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-slate-100 transition-all shadow-xl flex items-center gap-2 flex-shrink-0"
                    >
                        <SafeIcon icon={FiCalendar} />
                        Book Free Consultation
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default MidCtaSection;
