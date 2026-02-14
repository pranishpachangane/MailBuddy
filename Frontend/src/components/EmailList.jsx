import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EmailCard from './EmailCard';

const EmailList = ({ emails, activeTab }) => {
    if (!emails || emails.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center p-8 text-center h-full min-h-[400px]"
            >
                <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-12 h-12 text-indigo-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-900">No emails found</h3>
                <p className="mt-2 text-gray-500 max-w-sm">Your inbox is empty or no emails match the current filter.</p>
            </motion.div>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <motion.div
            className="flex flex-col"
            variants={container}
            initial="hidden"
            animate="show"
        >
            <AnimatePresence mode="popLayout">
                {emails.map((email) => (
                    <motion.div
                        key={email.id}
                        variants={item}
                        layout
                        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    >
                        <EmailCard email={email} activeTab={activeTab} />
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    );
};

export default EmailList;
