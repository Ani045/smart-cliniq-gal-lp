import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar, FaQuoteLeft, FaGoogle } from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';

const TestimonialSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const testimonials = [
        {
            content: "Big Thank you to Dr. Atul Peters and team for taking care of me so well at Max Saket Hospital. I had my doubts & fears with the gallbladder removal surgery due to stones but I didn't know my life would be so much better after the surgery.",
            initials: 'AT',
            name: 'Andrea Thomas',
        },
        {
            content: "Dr Atul NC Peters has indeed been a saviour to me. He was not only patient in listening to my whole story but also calmed me down and was so polite and honest in telling me what needs to be done.",
            initials: 'SS',
            name: 'Shivangi Singhal',
        },
        {
            content: "Dr. Atul performed a gall bladder surgery on my mother, who is 89 years old. Dr. Atul is an absolute legend who feels the pulse of the patients physical and emotional needs pre - and post surgery.",
            initials: 'MD',
            name: 'Major Anil Datta',
        },
        {
            content: "My was very complicated case of laparoscopic cholecystectomy with excision of colecystoenteric Fistula. It was with his knowledge and experience that it was a successful surgery.",
            initials: 'RS',
            name: 'Rohan Sharma',
        },
        {
            content: "I would like to extend my heartfelt gratitude to Dr. Atul Peters for providing an exceptional experience during my gallbladder surgery. His ability to explain the procedure in a simple and reassuring manner put me at ease immediately.",
            initials: 'GS',
            name: 'Gitika Sharma',
        },
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isAutoPlaying, testimonials.length]);

    const nextSlide = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setIsAutoPlaying(false);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-12 lg:py-16 bg-[#F0F8FC]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-2">
                        Patient <span className="text-primary-500">Success Stories</span>
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base">
                        Trusted by thousands of patients across Delhi NCR
                    </p>
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="hidden lg:block"
                    >
                        <img
                            src="https://res.cloudinary.com/damfndmrm/image/upload/v1765968661/test_td3opx.png"
                            alt="Happy Patients"
                            className="w-full rounded-2xl shadow-xl"
                        />
                    </motion.div>

                    {/* Right - Testimonial Slider */}
                    <div className="relative">
                        {/* Google Badge */}
                        <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                                <SafeIcon icon={FaGoogle} className="text-red-500" />
                                <span className="text-slate-700 text-sm font-medium">Verified Reviews</span>
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <SafeIcon key={i} icon={FaStar} className="text-yellow-400 text-xs" />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Testimonial Card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="bg-white rounded-2xl p-6 shadow-lg relative"
                            >
                                {/* Quote Icon */}
                                <div className="absolute -top-3 left-6 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center shadow">
                                    <SafeIcon icon={FaQuoteLeft} className="text-white text-xs" />
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <SafeIcon key={i} icon={FaStar} className="text-yellow-400 text-sm" />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                                    "{testimonials[currentIndex].content}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                                        <span className="font-bold text-primary-600 text-sm">
                                            {testimonials[currentIndex].initials}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">
                                            {testimonials[currentIndex].name}
                                        </h4>
                                        <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                            Verified Patient
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2">
                                {testimonials.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => {
                                            setIsAutoPlaying(false);
                                            setCurrentIndex(idx);
                                        }}
                                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-primary-500' : 'w-2 bg-slate-300'
                                            }`}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={prevSlide}
                                    className="p-2 rounded-full bg-white shadow hover:bg-slate-50 transition-colors"
                                >
                                    <SafeIcon icon={FiChevronLeft} className="text-lg text-primary-600" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="p-2 rounded-full bg-white shadow hover:bg-slate-50 transition-colors"
                                >
                                    <SafeIcon icon={FiChevronRight} className="text-lg text-primary-600" />
                                </button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-3 mt-6">
                            <div className="bg-white px-3 py-1.5 rounded-full shadow-sm">
                                <span className="text-slate-600 text-xs font-medium">⭐ 4.9/5 Rating</span>
                            </div>
                            <div className="bg-white px-3 py-1.5 rounded-full shadow-sm">
                                <span className="text-slate-600 text-xs font-medium">🏆 5000+ Surgeries</span>
                            </div>
                            <div className="bg-white px-3 py-1.5 rounded-full shadow-sm">
                                <span className="text-slate-600 text-xs font-medium">✅ 100% Safe</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSlider;
