import React from 'react';
import LoginForm from '../components/LoginForm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="min-h-screen flex bg-white font-sans">
            {/* Left Side - Hero Visuals */}
            <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between bg-[#0f172a] p-12 overflow-hidden text-white">
                {/* Background Effects */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-indigo-500/30 to-purple-500/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-blob"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-cyan-500/20 to-blue-500/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-blob animation-delay-4000"></div>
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
                            Welcome back to <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300">
                                Flow State.
                            </span>
                        </h1>
                        <p className="text-lg text-indigo-200/80 leading-relaxed max-w-md mx-auto">
                            Experience the calm of an organized inbox. Your personal AI assistant has been busy while you were away.
                        </p>
                    </motion.div>

                    {/* Floating Glass UI Element */}
                    <div className="relative w-full max-w-md aspect-video bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col">
                        <div className="p-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/50"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/50"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400/20 border border-green-400/50"></div>
                            </div>
                        </div>
                        <div className="flex-1 p-6 space-y-4 relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"></div>
                            {[0.8, 0.6, 0.4].map((opacity, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 + (i * 0.2) }}
                                    className="flex items-center gap-4 py-2"
                                >
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 animate-pulse"></div>
                                    <div className="space-y-2 flex-1">
                                        <div className="h-2 bg-white/10 rounded w-3/4"></div>
                                        <div className="h-2 bg-white/5 rounded w-1/2"></div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Featured Badge */}
                        <div className="absolute bottom-4 right-4 bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                            <span className="text-xs font-semibold text-emerald-100">Inbox Zero</span>
                        </div>
                    </div>
                </div>

                {/* Footer Quote */}
                <div className="relative z-10 text-center text-sm text-indigo-300/50">
                    &copy; 2026 MailBuddy Intelligent Email. Crafted for productivity.
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-24 relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-8 left-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center overflow-hidden">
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
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h2>
                        <p className="mt-2 text-gray-500">
                            Please enter your details to sign in.
                        </p>
                    </div>

                    <LoginForm />
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
