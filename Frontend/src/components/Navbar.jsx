import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm'
                : 'bg-transparent border-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer group" onClick={() => navigate('/')}>
                        <div className="relative w-10 h-10 mr-3 flex items-center justify-center bg-white rounded-xl shadow-lg shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                            <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-1" />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                            MailBuddy
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a
                            href="/#features"
                            className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors relative group"
                        >
                            Features
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                        </a>
                        <button
                            onClick={() => navigate('/about')}
                            className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors relative group"
                        >
                            About
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
                        </button>

                        <div className="h-6 w-px bg-gray-200 mx-2"></div>

                        <button
                            onClick={() => navigate('/login')}
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => navigate('/signup')}
                            className="bg-[#111827] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-900 hover:shadow-lg hover:scale-105 transition-all duration-300 shadow-xl shadow-gray-200/50"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-20 left-0 right-0 bg-white border-b border-gray-100 shadow-xl md:hidden overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            <a
                                href="/#features"
                                className="block px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Features
                            </a>
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    navigate('/about');
                                }}
                                className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                            >
                                About
                            </button>
                            <div className="border-t border-gray-100 my-4 pt-4 space-y-3">
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        navigate('/login');
                                    }}
                                    className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50"
                                >
                                    Log In
                                </button>
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        navigate('/signup');
                                    }}
                                    className="block w-full text-center px-4 py-3 rounded-xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                                >
                                    Sign Up Free
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
