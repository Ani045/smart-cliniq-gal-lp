import React from 'react';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';

const Footer = () => {
    return (
        <footer className="bg-[#07384C] pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                    {/* Logo & About */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src="https://www.atulpeters.com/front/img/logo-04.png"
                                alt="Smart Cliniqs Logo"
                                className="h-20 w-auto rounded-lg brightness-0 invert"
                            />

                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Premium healthcare services focused on minimally invasive surgeries and advanced patient care by Prof. (Dr.) Atul N. C. Peters.
                        </p>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h4 className="font-bold text-white text-lg mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="tel:+919910048755"
                                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                                >
                                    <SafeIcon icon={FiPhone} className="text-secondary-400" />
                                    <span className="text-sm">Call / WhatsApp: +91 9910048755</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://wa.me/919910048755"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                                >
                                    <SafeIcon icon={FaWhatsapp} className="text-green-400" />
                                    <span className="text-sm">WhatsApp Us</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:info@atulpeters.com"
                                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                                >
                                    <SafeIcon icon={FiMail} className="text-secondary-400" />
                                    <span className="text-sm">info@atulpeters.com</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Practice Locations */}
                    <div>
                        <h4 className="font-bold text-white text-lg mb-4">Practice Locations</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-slate-300">
                                <SafeIcon icon={FiMapPin} className="text-secondary-400 mt-1 flex-shrink-0" />
                                <span className="text-sm">SMART Cliniqs: J-24, Basement, Saket, New Delhi, India</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-300">
                                <SafeIcon icon={FiMapPin} className="text-secondary-400 mt-1 flex-shrink-0" />
                                <span className="text-sm">Max Smart Super Speciality Hospital, Saket, New Delhi, India</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-300">
                                <SafeIcon icon={FiMapPin} className="text-secondary-400 mt-1 flex-shrink-0" />
                                <span className="text-sm">Dubai & Muscat, Oman</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="text-center text-slate-400 text-sm pt-6 border-t border-slate-600">
                    © 2024 Smart Cliniqs. All rights reserved. | Prof. (Dr.) Atul N. C. Peters
                </div>
            </div>
        </footer>
    );
};

export default Footer;
