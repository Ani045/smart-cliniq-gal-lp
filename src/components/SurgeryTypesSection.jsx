import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaLaptopMedical, FaUserMd } from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';

const SurgeryTypesSection = () => {
    const surgeryTypes = [
        {
            title: 'Robotic Surgery',
            subtitle: 'Advanced Treatment Options',
            icon: FaRobot,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765963480/Gemini_Generated_Image_8sxnyz8sxnyz8sxn_wy6z1m.png',
            points: [
                'Performed through robotic arms controlled by the surgeon',
                'Offers precision, smaller incisions, and faster recovery',
                'Considered the upcoming standard of care',
                'Reduces blood loss during surgery',
                'Enhances dexterity and control',
                'Allows quicker return to daily activities'
            ]
        },
        {
            title: 'Laparoscopic Surgery',
            subtitle: 'Comprehensive Care',
            icon: FaLaptopMedical,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765963471/Gemini_Generated_Image_3thpt03thpt03thp_ci9k4f.png',
            points: [
                'Involves small incisions and a camera for internal visibility',
                'Minimally invasive with quicker healing time',
                'Provides enhanced magnification and clarity',
                'Less post-operative pain and scarring',
                'Shorter hospital stays',
                'Ideal for smaller or recurring gallbladder problems'
            ]
        },
        {
            title: 'Laser Surgery',
            subtitle: 'Advanced Minimally Invasive Care',
            icon: FaUserMd,
            image: 'https://res.cloudinary.com/damfndmrm/image/upload/v1765973636/Gemini_Generated_Image_kztyg7kztyg7kzty_m0skle.png',
            points: [
                'Uses focused laser technology for precise tissue cutting',
                'Minimally invasive with reduced trauma to surrounding tissues',
                'Lower bleeding risk due to laser cauterization',
                'Reduced post-operative pain and faster healing',
                'Minimal scarring with improved cosmetic outcomes',
                'Suitable for selected gallbladder conditions'
            ]
        }
    ];


    return (
        <section className="py-12 lg:py-12 ">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    {/* <span className="inline-block px-4 py-2 rounded-full text-sm font-bold text-primary-600 mb-4" style={{ backgroundColor: '#F0F8FC' }}>
                        Advanced Treatment Options
                    </span> */}
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-4">
                        Types of <span className="text-primary-500">Gallbladder Surgery</span>
                    </h2>
                    {/* <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Choose the best surgical approach tailored to your condition with our expert team
                    </p> */}
                </motion.div>

                {/* Surgery Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {surgeryTypes.map((surgery, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`group relative h-[280px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl cursor-pointer ${idx === 2 ? 'col-span-2 md:col-span-1 mx-auto w-1/2 md:w-full' : ''}`}
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 md:group-hover:scale-110"
                                style={{ backgroundImage: `url('${surgery.image}')` }}
                            />

                            {/* Default State - Dark Overlay with Title */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-500 md:group-hover:opacity-0" />

                            {/* Default Content (visible before hover) */}
                            <div className="absolute inset-0 flex flex-col items-center justify-end p-6 pb-10 transition-opacity duration-500 md:group-hover:opacity-0">
                                {/* <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
                                    <SafeIcon icon={surgery.icon} className="text-3xl text-white" />
                                </div> */}
                                {/* <span className="text-secondary-400 text-sm font-semibold uppercase tracking-wider mb-2">
                                    {surgery.subtitle}
                                </span> */}
                                <h3 className="text-2xl font-bold text-white text-center">
                                    {surgery.title}
                                </h3>
                            </div>

                            {/* Hover State - Full Details (desktop only) */}
                            <div className="absolute inset-0 bg-primary-600/95 flex-col justify-center p-6 hidden md:flex opacity-0 md:group-hover:opacity-100 transition-all duration-500 transform translate-y-4 md:group-hover:translate-y-0">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
                                    <SafeIcon icon={surgery.icon} className="text-2xl text-white" />
                                </div>
                                <span className="text-secondary-300 text-xs font-semibold uppercase tracking-wider mb-1">
                                    {surgery.subtitle}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-4">
                                    {surgery.title}
                                </h3>
                                <ul className="space-y-2">
                                    {surgery.points.map((point, pointIdx) => (
                                        <li key={pointIdx} className="flex items-start gap-2 text-white/90 text-sm">
                                            <span className="text-secondary-300 mt-1">✓</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SurgeryTypesSection;
