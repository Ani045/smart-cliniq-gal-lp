import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiAward, FiActivity } from 'react-icons/fi';
import { FaRobot } from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';

const DoctorSection = () => {
    const credentials = [
        { value: '25+', label: 'Years Experience', icon: FiAward },
        { value: '5000+', label: 'Surgeries', icon: FiActivity },
        { value: '300+', label: 'Robotic Cases', icon: FaRobot },
    ];

    return (
        <section className="py-12 lg:py-12 bg-[#F0F8FC]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800">
                        Smart Cliniqs: Your Trusted Partner for{' '}
                        <span className="text-primary-500">Gallbladder Excellence</span>
                    </h2>
                </motion.div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://res.cloudinary.com/damfndmrm/image/upload/v1765965520/doctors-image-2_zrqfhh.png"
                                alt="Prof. (Dr.) Atul N. C. Peters"
                                className="w-full object-cover"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-100 rounded-2xl -z-10"></div>
                        <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary-100 rounded-xl -z-10"></div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4">
                            Prof. (Dr.) Atul N. C. Peters
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {['DNB', 'FMAS', 'FIAGES', 'FASMBS', 'FALS'].map((credential, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 text-xs font-semibold rounded-full bg-primary-50 text-primary-600 border border-primary-100"
                                >
                                    {credential}
                                </span>
                            ))}
                        </div>

                        <p className="text-slate-600 leading-relaxed mb-6">
                            Prof. (Dr.) Atul N. C. Peters is a highly accomplished surgeon with over 25 years of experience
                            in bariatric, minimal access, and robotic surgery. He is a Fellow of the Indian Association of
                            Gastrointestinal Endo Surgeons and is internationally recognized for his surgical excellence,
                            especially in gallbladder surgery.
                        </p>

                        <p className="text-slate-600 leading-relaxed mb-8">
                            Dr. Peters offers advanced procedures like robotic surgery and laparoscopic surgery for complex cases.
                            Known for holding a world record in bariatric surgery, he is also a certified proctor in robotic surgery,
                            training fellow surgeons in the latest techniques.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {credentials.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100"
                                >
                                    <SafeIcon icon={stat.icon} className="text-2xl text-primary-500 mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
                                    <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <motion.button
                            onClick={() => {
                                const form = document.querySelector('#booking-form');
                                if (form) {
                                    form.scrollIntoView({ behavior: 'smooth' });
                                    setTimeout(() => {
                                        const input = form.querySelector('input');
                                        if (input) input.focus();
                                    }, 500);
                                }
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full sm:w-auto bg-primary-500 text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-primary-600 transition-all shadow-lg flex items-center justify-center gap-2"
                        >
                            <SafeIcon icon={FiCalendar} className="text-lg" />
                            Consult with our Gallbladder SPECIALISTS today!
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default DoctorSection;
