import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const FaqContactSection = () => {
    const [openFaq, setOpenFaq] = useState(0);

    const faqs = [
        {
            question: 'What are the common signs of gallbladder problems?',
            answer: 'Common signs include: Sudden or sharp pain in the upper right abdomen, nausea or vomiting after meals, bloating or indigestion, pain that radiates to the back or right shoulder, and fever/chills in case of infection.'
        },
        {
            question: 'Is an ultrasound (USG) necessary before gallbladder surgery?',
            answer: 'Yes, absolutely. Abdominal ultrasound (USG) is the most commonly recommended imaging test to detect gallstones, gallbladder inflammation, or bile duct issues. It helps your doctor confirm the diagnosis and decide the best treatment plan.'
        },
        {
            question: 'What is gallbladder surgery, and when is it needed?',
            answer: 'Gallbladder surgery—called cholecystectomy—is a procedure to remove the gallbladder. It is recommended when gallstones or other gallbladder problems cause repeated pain, infections, or complications.'
        },
        {
            question: 'What are the types of gallbladder surgery?',
            answer: 'There are three main types: Laparoscopic (minimally invasive, quick recovery), Robotic (high-precision, tech-assisted), and Open Surgery (traditional method for complex cases). Most patients today undergo laparoscopic or robotic surgery.'
        },
        {
            question: 'Is gallbladder surgery painful?',
            answer: 'During surgery, you\'ll be under general anesthesia and won\'t feel any pain. Post-surgery, you may feel mild discomfort for a few days, which is manageable with medications. Most people return to normal activities within a week.'
        },
        {
            question: 'Can you live a normal life without a gallbladder?',
            answer: 'Yes! The liver continues to produce bile even after the gallbladder is removed. Most people live a completely normal life after surgery, with minor dietary adjustments in the early weeks.'
        },
        {
            question: 'How long is the recovery after gallbladder surgery?',
            answer: 'Laparoscopic/Robotic Surgery: Recovery is usually 2-3 days. Open Surgery: Recovery may take 4–6 weeks depending on the case. Your doctor will give you personalized post-op care instructions.'
        },
    ];

    const contactInfo = [
        {
            icon: FiPhone,
            label: 'Phone',
            value: '+91-9999999999',
            link: 'tel:+919999999999'
        },
        {
            icon: FiMail,
            label: 'Email',
            value: 'info@smartcliniqs.com',
            link: 'mailto:info@smartcliniqs.com'
        },
        {
            icon: FiMapPin,
            label: 'Location',
            value: 'Smart Cliniqs, Saket, Delhi',
            link: 'https://maps.google.com'
        },
        {
            icon: FiClock,
            label: 'Hours',
            value: 'Mon-Sat: 9AM - 7PM',
            link: null
        },
    ];

    return (
        <section className="py-12 lg:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                    {/* FAQs Column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-6"
                        >
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-2">
                                Frequently Asked <span className="text-primary-500">Questions</span>
                            </h2>
                            <p className="text-slate-600">
                                Get answers to common queries about gallbladder surgery
                            </p>
                        </motion.div>

                        <div className="space-y-3">
                            {faqs.map((faq, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="border border-slate-200 rounded-xl overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                                        className="w-full flex items-center justify-between p-4 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
                                    >
                                        <span className="font-semibold text-slate-800 text-sm md:text-base pr-4">
                                            {faq.question}
                                        </span>
                                        <SafeIcon
                                            icon={FiChevronDown}
                                            className={`text-primary-500 flex-shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="p-4 text-slate-600 text-sm leading-relaxed bg-white">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Contact & Map Column */}
                    <div className="flex flex-col gap-5">
                        {/* Contact Cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-2"
                        >
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-2">
                                Get in <span className="text-primary-500">Touch</span>
                            </h2>
                            <p className="text-slate-600">
                                We're here to help with your queries
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-4">
                            {contactInfo.map((info, idx) => (
                                <motion.a
                                    key={idx}
                                    href={info.link || '#'}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ y: -3 }}
                                    className="bg-gradient-to-br from-slate-50 to-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-200 transition-all group"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mb-3 group-hover:bg-primary-500 transition-colors">
                                        <SafeIcon icon={info.icon} className="text-primary-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <p className="text-xs text-slate-500 mb-1">{info.label}</p>
                                    <p className="text-sm font-semibold text-slate-800 truncate">{info.value}</p>
                                </motion.a>
                            ))}
                        </div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex-1 rounded-2xl overflow-hidden shadow-lg border border-slate-200 min-h-[250px]"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7011.372077084826!2d77.20587741583589!3d28.519092299449177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce117f530b6ad%3A0x5e334df485728cf6!2sSMART%20Cliniqs!5e0!3m2!1sen!2sin!4v1765967226705!5m2!1sen!2sin"
                                className="w-full h-full min-h-[250px]"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Smart Cliniqs Location"
                            ></iframe>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqContactSection;
