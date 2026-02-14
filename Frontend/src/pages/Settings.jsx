import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import CategoryManager from '../components/CategoryManager';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Settings = () => {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <div className="flex h-screen bg-[#F3F4F6] overflow-hidden font-sans">
            <Sidebar
                activeTab="settings"
                onTabChange={(tab) => navigate(`/dashboard?tab=${tab}`)}
                onLogout={handleLogout}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0 bg-[#F3F4F6] transition-all duration-300 relative">
                {/* Glass Header */}
                <header className="sticky top-0 z-20 bg-white/75 backdrop-blur-xl border-b border-gray-200/60 shadow-sm transition-all duration-300">
                    <div className="px-4 py-3 md:px-8 md:py-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <button
                                className="mr-3 md:hidden p-2 rounded-xl text-gray-500 hover:text-indigo-600 hover:bg-gray-100/80 transition-all active:scale-95"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                            <h1 className="text-xl md:text-2xl font-bold text-gray-900 capitalize tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                Settings
                            </h1>
                        </div>


                        {/* Profile (Consistent with Dashboard) */}
                        <div className="flex items-center space-x-2 md:space-x-4">
                            <div
                                onClick={() => navigate('/profile')}
                                className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white cursor-pointer hover:shadow-lg hover:ring-indigo-100 transition-all transform hover:scale-105 overflow-hidden"
                            >
                                {auth.currentUser?.photoURL ? (
                                    <img src={auth.currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-sm md:text-base">
                                        {auth.currentUser?.displayName ? auth.currentUser.displayName.charAt(0).toUpperCase() : (auth.currentUser?.email ? auth.currentUser.email.charAt(0).toUpperCase() : 'U')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="max-w-4xl mx-auto space-y-8"
                    >
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-1">Preferences</h2>
                            <p className="text-gray-500 text-sm">Manage your email categories and application settings.</p>
                        </div>

                        {/* Categories Section */}
                        <section>
                            <CategoryManager />


                            {/* More sections can be added here */}
                        </section>

                        {/* Destructive Zone */}
                        <section className="bg-white rounded-xl shadow-sm border border-red-100 p-6">
                            <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 className="font-medium text-gray-900">Reset Database</h3>
                                    <p className="text-gray-500 text-sm mt-1">
                                        This will delete all emails and accounts linked to your user.
                                        Use this if you are experiencing sync issues or data mismatches.
                                    </p>
                                </div>
                                <ResetDbButton />
                            </div>
                        </section>

                        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-not-allowed">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-semibold text-gray-800">Notifications (Coming Soon)</h2>
                                <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-md">Pro</span>
                            </div>
                            <p className="text-gray-500 text-sm">Configure how you want to be notified about important emails using AI.</p>
                        </section>

                    </motion.div>
                </main>
            </div>
        </div >
    );
};

// Internal component for Reset DB
const ResetDbButton = () => {
    const [loading, setLoading] = useState(false);

    const handleReset = async () => {
        if (!window.confirm("ARE YOU SURE? This will delete ALL your emails and accounts. This action cannot be undone.")) {
            return;
        }

        setLoading(true);
        try {
            await import('../services/emailService').then(m => m.emailService.resetDatabase(auth.currentUser.uid));
            alert("Database reset successfully. Please log in again or add an account.");
            await signOut(auth);
            window.location.href = '/';
        } catch (error) {
            alert("Failed to reset database: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleReset}
            disabled={loading}
            className="px-4 py-2 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors border border-red-200 disabled:opacity-50"
        >
            {loading ? 'Resetting...' : 'Reset Database'}
        </button>
    );
};

export default Settings;
