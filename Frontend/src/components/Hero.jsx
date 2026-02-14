import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
    const navigate = useNavigate();

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="relative overflow-hidden bg-white pt-32 pb-20 lg:pt-40 lg:pb-28">
            {/* Abstract Backgrounds */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
                <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-pink-200/40 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-4000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left flex flex-col justify-center"
                    >
                        <motion.div variants={fadeInUp}>
                            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold tracking-wide uppercase mb-6 border border-indigo-100 shadow-sm">
                                🚀 AI-Powered Productivity
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeInUp} className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-tight">
                            <span className="block">Reclaim Your</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Inbox with AI.</span>
                        </motion.h1>

                        <motion.p variants={fadeInUp} className="mt-6 text-lg text-gray-600 sm:mt-8 sm:text-lg lg:text-xl leading-relaxed max-w-lg mx-auto lg:mx-0">
                            Your intelligent assistant for sorting, scheduling, and summarizing email. Less noise, more focus. Experience the future of email management today.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="mt-10 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                            <div className="space-y-4 sm:space-y-0 sm:flex sm:space-x-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => navigate('/signup')}
                                    className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-[#111827] text-white font-semibold rounded-xl hover:bg-gray-900 hover:shadow-2xl hover:shadow-gray-400/50 transition-all text-lg"
                                >
                                    Get Started Free
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => navigate('/login')}
                                    className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all text-lg border border-gray-200 shadow-sm hover:shadow-md"
                                >
                                    View Demo
                                </motion.button>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="mt-10 flex items-center justify-center lg:justify-start space-x-5">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className={`w-9 h-9 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs overflow-hidden`}>
                                        <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="User" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm">
                                <div className="flex items-center text-yellow-400 mb-0.5">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <svg key={s} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>
                                <p className="text-gray-500 font-medium">Loved by 2,000+ productivity geeks</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Image (Floating) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 relative z-10"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="relative mx-auto w-full rounded-2xl shadow-2xl lg:max-w-md overflow-hidden bg-white border border-gray-100" // Added border
                        >
                            {/* Window Actions */}
                            <div className="flex items-center px-5 py-4 border-b border-gray-100 bg-gray-50/80 backdrop-blur-sm">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                                <div className="mx-auto bg-white px-3 py-1.5 rounded-md border border-gray-200 shadow-sm text-[10px] text-gray-400 font-mono flex items-center gap-2">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    app.mailbuddy.ai
                                </div>
                            </div>

                            <div className="flex h-[400px]">
                                {/* Sidebar */}
                                <div className="w-20 bg-gray-50/50 border-r border-gray-100 flex flex-col items-center py-6 space-y-6">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/10 overflow-hidden">
                                        <img src="/logo.png" alt="Logo" className="w-full h-full object-contain p-1" />
                                    </div>
                                    <div className="space-y-4 w-full flex flex-col items-center pt-4">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                                        <div className="w-10 h-10 rounded-xl text-gray-400 flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                                        <div className="w-10 h-10 rounded-xl text-gray-400 flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg></div>
                                    </div>
                                </div>

                                {/* Main Area */}
                                <div className="flex-1 p-6 bg-white relative">
                                    <div className="flex justify-between items-center mb-6">
                                        <div>
                                            <h3 className="text-gray-900 font-bold text-lg">Morning Review</h3>
                                            <p className="text-gray-400 text-xs mt-1">Found 3 important items</p>
                                        </div>
                                        <button className="bg-indigo-600 text-white text-xs px-4 py-2 rounded-lg font-medium shadow-md shadow-indigo-200">New Message</button>
                                    </div>

                                    <div className="space-y-3">
                                        {/* Card 1 */}
                                        <motion.div
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.8 }}
                                            className="flex items-start space-x-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer group"
                                        >
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">JS</div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <p className="text-sm font-bold text-gray-900 truncate">John Smith</p>
                                                </div>
                                                <p className="text-xs text-gray-600 truncate mt-0.5">Project requirements update - Q4 Review</p>
                                                <div className="mt-2 flex gap-2">
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-50 text-red-600 border border-red-100">Urgent</span>
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-gray-50 text-gray-500 border border-gray-100">
                                                        Draft Ready
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Card 2 */}
                                        <motion.div
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 1.0 }}
                                            className="flex items-start space-x-3 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-all cursor-pointer opacity-60 hover:opacity-100"
                                        >
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">SL</div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <p className="text-sm font-bold text-gray-900 truncate">Sarah Lee</p>
                                                </div>
                                                <p className="text-xs text-gray-500 truncate mt-0.5">Meeting confirmation: Design Sync</p>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Abstract Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.2, type: "spring" }}
                            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-float"
                            style={{ animationDelay: "1s" }}
                        >
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-900">Inbox Zero</p>
                                <p className="text-[10px] text-gray-500">Achieved in 5 mins</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
