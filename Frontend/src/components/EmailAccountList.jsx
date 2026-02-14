import React, { useEffect, useState } from 'react';
import { auth } from '../config/firebase';
import { motion, AnimatePresence } from 'framer-motion';

const EmailAccountList = ({ refreshTrigger }) => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAccounts = async () => {
            setLoading(true);
            try {
                const user = auth.currentUser;
                if (!user) return; // Wait for auth

                const response = await fetch(`http://localhost:8000/email-accounts?user_id=${user.uid}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch accounts');
                }
                const data = await response.json();
                setAccounts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAccounts();
    }, [refreshTrigger]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-10 space-y-3">
            <div className="w-8 h-8 border-2 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <span className="text-gray-400 text-sm font-medium">Loading accounts...</span>
        </div>
    );

    if (error) return (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center shadow-sm">
            <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
        </div>
    );

    if (accounts.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200"
            >
                <div className="mx-auto h-12 w-12 text-gray-300 mb-3">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No accounts connected</h3>
                <p className="mt-1 text-sm text-gray-500">Connect a Gmail or Outlook account to get started.</p>
            </motion.div>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0 }
    };

    const handleDelete = async (accountId) => {
        if (!window.confirm("Are you sure you want to disconnect this account? All associated emails will be removed.")) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:8000/email-accounts/${accountId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to disconnect account');
            }

            // Remove from state locally
            setAccounts(prev => prev.filter(a => a.id !== accountId));
        } catch (err) {
            alert("Error disconnecting account: " + err.message);
        }
    };

    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={container}
            initial="hidden"
            animate="show"
        >
            <AnimatePresence>
                {accounts.map((account) => (
                    <motion.div
                        key={account.id}
                        variants={item}
                        layout
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white border border-gray-100 rounded-xl p-5 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
                    >
                        {/* Decorative Brand Accent Background */}
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br opacity-5 rounded-bl-full transform translate-x-8 -translate-y-8 transition-transform group-hover:scale-110
                            ${account.provider === 'Gmail' ? 'from-red-500 to-orange-500' :
                                account.provider === 'Outlook' ? 'from-blue-500 to-cyan-500' : 'from-gray-500 to-gray-700'}`}
                        />

                        <div className="flex items-start space-x-4 relative z-10 pr-12">
                            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0
                                ${account.provider === 'Gmail' ? 'bg-gradient-to-br from-red-500 to-red-600' :
                                    account.provider === 'Outlook' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-gray-500 to-gray-600'}`}>
                                {account.provider ? account.provider.charAt(0) : 'E'}
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-bold text-gray-900 truncate">{account.provider || 'Email Provider'}</h3>
                                <p className="text-sm text-gray-500 font-medium truncate">{account.email}</p>
                                <div className="flex items-center mt-2 space-x-2">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-50 text-green-700 border border-green-100 uppercase tracking-wide">
                                        Active
                                    </span>
                                    <span className="text-xs text-gray-300">•</span>
                                    <span className="text-xs text-gray-400 truncate max-w-[100px]">{account.imap_server}</span>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 z-20">
                            <button
                                onClick={() => handleDelete(account.id)}
                                className="group flex items-center justify-center w-8 h-8 rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm"
                                title="Disconnect Account"
                            >
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    );
};

export default EmailAccountList;
