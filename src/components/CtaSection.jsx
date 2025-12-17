import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiPhone } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const CtaSection = () => {
    const scrollToForm = () => {
        const formElement = document.querySelector('#booking-form');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                const firstInput = formElement.querySelector('input');
                if (firstInput) firstInput.focus();
            }, 500);
        }
    };

    return (
        <section className="py-14 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-4">
                        Ready to Live <span className="text-secondary-300">Pain-Free?</span>
                    </h2>
                    <p className="text-white/80 text-base md:text-lg mb-8 max-w-2xl mx-auto">
                        Book your consultation with Delhi's top gallbladder specialist today and take the first step towards a healthier life.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            onClick={scrollToForm}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-primary-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-slate-100 transition-all shadow-xl flex items-center justify-center gap-2"
                        >
                            <SafeIcon icon={FiCalendar} className="text-lg" />
                            Book Appointment Now
                        </motion.button>
                        <motion.a
                            href="tel:+919910048755"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-transparent border-2 border-white/50 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-white hover:text-primary-700 transition-all flex items-center justify-center gap-2"
                        >
                            <SafeIcon icon={FiPhone} className="text-lg" />
                            Call +91 9910048755
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CtaSection;
