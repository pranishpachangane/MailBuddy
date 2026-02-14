import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ activeTab, onTabChange, onLogout, isOpen, onClose, onComposeClick }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const navItems = [
        {
            id: 'inbox', label: 'Inbox', icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
            )
        },
        {
            id: 'sent', label: 'Sent', icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
            )
        },
        {
            id: 'drafts', label: 'Drafts', icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        },
        {
            id: 'labels', label: 'Trash', icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            )
        },
        {
            id: 'accounts', label: 'Accounts', icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
    ];

    const sidebarVariants = {
        open: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
        closed: { x: "-100%", opacity: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    };

    const containerVariants = {
        show: {
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { x: -20, opacity: 0 },
        show: { x: 0, opacity: 1 }
    };

    // Determine animation state: Always "open" on desktop, toggleable on mobile
    const animateState = isMobile ? (isOpen ? "open" : "closed") : "open";

    // Force initial state to open on desktop to prevent hydration mismatch/flash
    const initialState = isMobile ? "closed" : "open";

    return (
        <AnimatePresence>
            {/* Mobile Overlay */}
            {isOpen && isMobile && (
                <motion.div
                    key="mobile-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-20 md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <motion.aside
                key="sidebar"
                className={`
                    fixed inset-y-0 left-0 z-30 w-72 bg-white/90 backdrop-blur-xl border-r border-gray-200/60
                    flex flex-col h-full md:static md:shadow-none
                    ${isMobile ? "shadow-2xl" : ""}
                `}
                variants={sidebarVariants}
                initial={initialState}
                animate={animateState}
            >
                {/* Logo Area */}
                <div className="h-20 flex items-center justify-between px-6">
                    <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => navigate('/dashboard')}>
                        <div className="relative">
                            <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/10 relative z-10 overflow-hidden">
                                <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-1" />
                            </div>
                        </div>
                        <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
                            MailBuddy
                        </span>
                    </div>
                    <button onClick={onClose} className="md:hidden text-gray-400 hover:text-gray-600 bg-gray-50 p-2 rounded-full">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Compose Button */}
                <div className="px-5 mb-8">
                    <motion.button
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                            if (onComposeClick) {
                                onComposeClick();
                            } else {
                                navigate('/dashboard');
                            }
                        }}
                        className="w-full relative overflow-hidden group bg-[#111827] text-white py-4 px-4 rounded-2xl shadow-xl shadow-gray-200 transition-all"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative flex items-center justify-center space-x-2 font-semibold">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>New Message</span>
                        </div>
                    </motion.button>
                </div>

                {/* Navigation */}
                <motion.nav
                    className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    {navItems.map((item) => (
                        <React.Fragment key={item.id}>
                            <motion.button
                                variants={itemVariants}
                                whileHover={{ x: 4 }}
                                onClick={() => {
                                    if (item.id === 'accounts') {
                                        navigate('/email-accounts');
                                    } else {
                                        onTabChange && onTabChange(item.id);
                                    }
                                    onClose && onClose(); // Close on mobile selection, if onClos prop is provided
                                }}
                                className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
                                ${activeTab === item.id
                                        ? 'bg-indigo-50/80 text-indigo-600 shadow-sm'
                                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`
                                }
                            >
                                {/* Active Indicator */}
                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="activeTabIndicator"
                                        className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-indigo-500 rounded-r-full"
                                    />
                                )}

                                <span className={`transition-colors duration-200 ${activeTab === item.id ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                    {item.icon}
                                </span>
                                <span>{item.label}</span>
                            </motion.button>
                            {item.id === 'accounts' && (
                                <div className="my-2 mx-4 border-t border-gray-100"></div>
                            )}
                        </React.Fragment>
                    ))}
                </motion.nav>

                {/* Bottom Actions */}
                <div className="p-4 mt-auto space-y-1">
                    <button
                        onClick={() => {
                            navigate('/settings');
                            onClose && onClose();
                        }}
                        className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
                            ${location.pathname === '/settings'
                                ? 'bg-indigo-50/80 text-indigo-600 shadow-sm'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`
                        }
                    >
                        {/* Active Indicator for Settings */}
                        {location.pathname === '/settings' && (
                            <div className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-indigo-500 rounded-r-full" />
                        )}
                        <svg className={`w-5 h-5 transition-colors ${location.pathname === '/settings' ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Settings</span>
                    </button>
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors group"
                    >
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span>Log Out</span>
                    </button>
                </div>
            </motion.aside>
        </AnimatePresence>
    );
};

export default Sidebar;
