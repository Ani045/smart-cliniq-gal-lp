import React from 'react';
import { motion } from 'framer-motion';

const ServicesSection = () => {
    const services = [
        {
            title: 'Hernia Surgery',
            description: 'Advanced hernia repair with minimal recovery time',
            image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Weight Loss Surgery',
            description: 'Bariatric procedures for lasting weight management',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Anorectal Surgery',
            description: 'Expert treatment for piles, fissures & fistulas',
            image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Robotic Surgery',
            description: 'Precision surgery with robotic-assisted technology',
            image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Laparoscopic Surgery',
            description: 'Minimally invasive procedures with faster recovery',
            image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'GERD Surgery',
            description: 'Effective treatment for acid reflux conditions',
            image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Dietitian',
            description: 'Personalized nutrition plans for surgical recovery',
            image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=300',
        },
        {
            title: 'Appendix Surgery',
            description: 'Safe and quick appendectomy procedures',
            image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&q=80&w=300',
        },
    ];

    return (
        <section className="py-12 lg:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-4">
                        Comprehensive Surgical Services
                    </h2>

                </motion.div>

                {/* Services Grid - 3 columns with horizontal cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            whileHover={{ y: -3, boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
                            className="group flex items-center gap-4 bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:border-primary-200 transition-all duration-300 cursor-pointer"
                        >
                            {/* Image */}
                            <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-base font-bold text-slate-800 mb-1 group-hover:text-primary-500 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
