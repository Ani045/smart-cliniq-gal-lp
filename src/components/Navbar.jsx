import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToBooking = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <img
                        src="https://www.atulpeters.com/front/img/logo-04.png"
                        alt="Smart Cliniqs Logo"
                        className={`transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'} w-auto`}
                    />
                </div>

                {/* Book Appointment Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToBooking}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all ${scrolled
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 hover:bg-primary-600'
                        : 'bg-[#07384C] text-white shadow-lg hover:bg-primary-50'
                        }`}
                >
                    <SafeIcon icon={FiCalendar} />
                    <span>Book An Appointment</span>
                </motion.button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
