import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiActivity, FiAward, FiClock, FiShield } from 'react-icons/fi';
import { IoCall } from 'react-icons/io5';
import { FaRobot } from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';

const HeroSection = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
    };

    const stats = [
        {
            value: '5000+',
            label: 'Successful Surgeries',
            icon: FiActivity,
            bgImage:
                'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400',
        },
        {
            value: '25+',
            label: 'Years Experience',
            icon: FiAward,
            bgImage:
                'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400',
        },
        {
            value: '300+',
            label: 'Robotic Cases',
            icon: FaRobot,
            bgImage:
                'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=400',
        },
        {
            value: '24/7',
            label: 'Emergency Care',
            icon: FiClock,
            bgImage:
                'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400',
        },
    ];

    return (
        <section className="relative overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-8 lg:pt-24 lg:pb-8 relative z-10">
                {/* Desktop: Two column layout | Mobile: Single column with custom order */}
                <div className="flex flex-col lg:grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 lg:items-start">

                    {/* Heading Section - Order 1 on mobile, stays in left column on desktop */}
                    <motion.div
                        {...fadeInUp}
                        className="text-center lg:text-left order-1 lg:order-1"
                    >
                        <div className="inline-block bg-primary-50 text-primary-600 px-5 py-2.5 rounded-full text-sm font-bold mb-6 mx-auto lg:mx-0 border border-primary-100">
                            🏥 Leading Gallbladder Care in Delhi NCR
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-6xl font-extrabold text-slate-800 mb-6 leading-tight">
                            Gallbladder {' '}
                            <span className="text-primary-500">
                                Stone Treatment in Delhi
                            </span>
                        </h1>

                        {/* Key Points */}
                        <ul className="space-y-3 mb-8 max-w-xl mx-auto lg:mx-0">
                            <li className="flex items-center gap-3 text-slate-600">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center">
                                    <span className="text-secondary-600 text-sm">✓</span>
                                </span>
                                <span className="text-base md:text-lg font-medium">Minimally invasive solutions for gallstones</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center">
                                    <span className="text-secondary-600 text-sm">✓</span>
                                </span>
                                <span className="text-base md:text-lg font-medium">World-class Robotic Surgery techniques</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center">
                                    <span className="text-secondary-600 text-sm">✓</span>
                                </span>
                                <span className="text-base md:text-lg font-medium">Advanced Laparoscopic procedures</span>
                            </li>
                        </ul>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-10 lg:mb-10 justify-center lg:justify-start">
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
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[#07384C] text-white px-8 py-3.5 rounded-xl text-base font-bold hover:border-primary-500 hover:bg-primary-50 hover:text-black transition-all shadow-lg flex items-center justify-center gap-2"
                            >
                                <SafeIcon icon={FiCalendar} className="text-lg" />
                                Book An Appointment
                            </motion.button>
                            <motion.a
                                href="tel:+919910048755"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[#07384C] text-white border-2 border-primary-200 px-8 py-3.5 rounded-xl text-base font-bold hover:border-primary-500 hover:bg-primary-50 hover:text-black transition-all shadow-md flex items-center justify-center gap-2"
                            >
                                <SafeIcon icon={IoCall} className="text-lg" />
                                Call Now
                            </motion.a>
                        </div>

                        {/* Stats - Hidden on mobile, shown on desktop */}
                        <div className="hidden lg:grid grid-cols-2 gap-4">
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.02 }}
                                    className="relative rounded-2xl overflow-hidden shadow-xl h-36 cursor-pointer group"
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                        style={{ backgroundImage: `url('${stat.bgImage}')` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30"></div>

                                    <div className="relative z-10 h-full flex flex-col items-start justify-end text-left p-5">
                                        <SafeIcon icon={stat.icon} className="text-2xl text-secondary-400 mb-2" />
                                        <div className="text-3xl font-bold text-white leading-tight">
                                            {stat.value}
                                        </div>
                                        <div className="text-xs font-semibold text-white/90 uppercase tracking-wide">
                                            {stat.label}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column Container - Contains image and form */}
                    <div className="contents lg:block lg:order-2">
                        {/* Hero Image - Order 2 on mobile */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-none lg:mb-5"
                        >
                            <img
                                src="https://res.cloudinary.com/damfndmrm/image/upload/v1765953357/hero_jfg8zn.png"
                                alt="Gallbladder Surgery Expert"
                                className="w-full object-cover"
                            />
                        </motion.div>

                        {/* Form Card - Order 3 on mobile */}
                        <motion.div
                            id="booking-form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 order-3 lg:order-none"
                        >
                            <div className="px-6 py-5" style={{ backgroundColor: '#F0F8FC' }}>
                                <h3 className="text-lg font-bold text-primary-700">📅 Book Your Appointment</h3>
                                <p className="text-xs text-slate-500 mt-1">Fill in your details and we'll get back to you</p>
                            </div>
                            <div className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                                First Name*
                                            </label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                placeholder="Your Name"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                                Phone*
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="Your Phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                            Email*
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Your Email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            placeholder="Describe your symptoms..."
                                            rows="3"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none transition-all"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-primary-500 text-white py-3.5 rounded-xl text-base font-bold hover:bg-primary-600 transition-all shadow-lg"
                                    >
                                        Enquire Now →
                                    </button>
                                </form>
                                <div className="flex items-center justify-center gap-2 mt-4 text-slate-500 text-xs">
                                    <SafeIcon icon={FiShield} className="text-secondary-500" />
                                    <span>Your information is secure and confidential.</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Stats - Order 4 on mobile, hidden on desktop (shown in left column instead) */}
                    <div className="grid grid-cols-2 gap-4 order-4 lg:hidden">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.02 }}
                                className="relative rounded-2xl overflow-hidden shadow-xl h-36 cursor-pointer group"
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${stat.bgImage}')` }}
                                ></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30"></div>

                                <div className="relative z-10 h-full flex flex-col items-start justify-end text-left p-5">
                                    <SafeIcon icon={stat.icon} className="text-2xl text-secondary-400 mb-2" />
                                    <div className="text-3xl font-bold text-white leading-tight">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs font-semibold text-white/90 uppercase tracking-wide">
                                        {stat.label}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
