import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ConnectAccountForm from '../components/ConnectAccountForm';
import EmailAccountList from '../components/EmailAccountList';
import { auth } from '../config/firebase';
import { motion } from 'framer-motion';

const EmailAccounts = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('accounts');
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleAccountConnected = () => {
        setRefreshTrigger(prev => prev + 1);
    };

    const handleLogout = async () => {
        try {
            await auth.signOut();
            navigate('/');
        } catch (error) {
            console.error("Error logging out", error);
        }
    };

    // Internal handler to bridge Sidebar's onTabChange to App's onNavigate
    const handleTabChange = (tab) => {
        if (tab === 'accounts') {
            // Stay here
        } else if (tab === 'settings') {
            navigate('/settings');
        } else {
            navigate(`/dashboard?tab=${tab}`);
        }
    }

    return (
        <div className="flex h-screen bg-[#F3F4F6] font-sans overflow-hidden">
            <Sidebar
                activeTab={activeTab}
                onTabChange={handleTabChange}
                onLogout={handleLogout}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0 bg-[#F3F4F6] transition-all duration-300 relative overflow-hidden">
                {/* Glass Header */}
                <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-200">
                    <div className="px-6 py-4 md:px-8 md:py-5 flex items-center justify-between">
                        <div className="flex items-center">
                            {/* Mobile Menu Button */}
                            <button
                                className="mr-3 md:hidden p-2 rounded-xl text-gray-500 hover:text-indigo-600 hover:bg-gray-100 transition-colors focus:outline-none"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>

                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                                    Email Accounts
                                </h1>
                                <p className="mt-1 text-sm text-gray-500 hidden md:block">
                                    Manage your connected email providers.
                                </p>
                            </div>
                        </div>
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white">
                            <span className="text-sm">JD</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-6xl mx-auto space-y-8"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            {/* Left Column: Form */}
                            <div className="lg:col-span-1">
                                <ConnectAccountForm onAccountConnected={handleAccountConnected} />
                            </div>

                            {/* Right Column: List */}
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 p-6">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        Connected Accounts
                                    </h2>
                                    <EmailAccountList refreshTrigger={refreshTrigger} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default EmailAccounts;
