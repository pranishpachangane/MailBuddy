import React from 'react';
import SignupForm from '../components/SignupForm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Signup = () => {
    return (
        <div className="min-h-screen flex bg-white font-sans">
            {/* Left Side - Hero Visuals */}
            <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between bg-[#0f172a] p-12 overflow-hidden text-white">
                {/* Background Effects */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3 animate-blob"></div>
                    <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-indigo-500/20 to-purple-500/20 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 animate-blob animation-delay-2000"></div>
                </div>

                {/* Logo Area */}
                <div className="relative z-10">
                    <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                            <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-0.5" />
                        </div>
                        <span>MailBuddy</span>
                    </Link>
                </div>

                {/* Main Visual Content */}
                <div className="relative z-10 flex flex-col items-center justify-center flex-1 max-w-xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mb-12"
                    >
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                            Join the future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300">
                                Productivity.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-300/80 leading-relaxed max-w-md mx-auto">
                            Start saving 4+ hours every week. Join thousands of professionals who trust MailBuddy with their inbox.
                        </p>
                    </motion.div>

                    {/* Animated Metrics Visual */}
                    <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-left"
                        >
                            <div className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">Efficiency</div>
                            <div className="text-4xl font-bold text-white mb-1">3x</div>
                            <div className="text-sm text-slate-400">Faster email processing</div>
                        </motion.div>
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-left"
                        >
                            <div className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">Focus</div>
                            <div className="text-4xl font-bold text-white mb-1">100%</div>
                            <div className="text-sm text-slate-400">Important threads only</div>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="col-span-2 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center justify-between"
                        >
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#0f172a] bg-gray-200 flex items-center justify-center overflow-hidden`}>
                                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                                    </div>
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-[#0f172a] bg-slate-700 flex items-center justify-center text-xs font-medium text-white">
                                    +2k
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-white">Join the Community</div>
                                <div className="text-xs text-slate-400">Productivity enthusiasts</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Footer Quote */}
                <div className="relative z-10 text-center text-sm text-slate-500">
                    Trusted by leaders at <span className="font-semibold text-slate-300">TechCorp</span>, <span className="font-semibold text-slate-300">Innovate</span>, and <span className="font-semibold text-slate-300">FutureCo</span>.
                </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-24 relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-8 left-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900">
                        <div className="w-8 h-8 rounded-lg bg-cyan-600 flex items-center justify-center overflow-hidden">
                            <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-0.5 bg-white" />
                        </div>
                        <span>MailBuddy</span>
                    </Link>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h2>
                        <p className="mt-2 text-gray-500">
                            Get started with your free 30-day trial.
                        </p>
                    </div>
                    <SignupForm />
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
