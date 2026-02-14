import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { emailService } from '../services/emailService';
import { auth } from '../config/firebase';

const ComposeModal = ({ isOpen, onClose, initialData = {}, accounts = [] }) => {
    const [to, setTo] = useState('');
    const [subject, setSubject] = useState('');
    const [body, setBody] = useState('');
    const [selectedAccountId, setSelectedAccountId] = useState('');
    const [success, setSuccess] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isOpen) {
            setTo(initialData.to || '');
            setSubject(initialData.subject || '');

            // Format body with standard quoting if it's a reply/forward
            let formattedBody = initialData.body || '';
            if (initialData.replyTo) {
                // Smart Quoting: Try to extract only the latest message
                // This addresses "whole earlier conversation" issue
                let originalText = initialData.originalBody || '';

                // Common splitters for history
                const historyMarkers = [
                    /On\s+.+\s+wrote:/i,          // Gmail/Standard style
                    /From:\s+.+/i,                // Outlook/Standard style
                    /[-]+ Original Message [-]+/i, // Custom/Old style
                    /_{3,}/,                      // Underscore separators
                ];

                const lines = originalText.split('\n');
                let relevantLines = [];

                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i];
                    // Check if this line looks like the start of a history block
                    const isHistoryStart = historyMarkers.some(marker => marker.test(line));

                    // If we found a marker, and we have some content already, 
                    // assume the rest is history and stop.
                    // (We check i > 0 to capture at least one line if the marker is at the very top, 
                    // though usually markers are after the new text)
                    if (isHistoryStart && i > 0) {
                        break;
                    }
                    relevantLines.push(line);
                }

                const quotedBody = relevantLines.map(line => `> ${line}`).join('\n');
                formattedBody = `\n\nOn ${initialData.originalDate}, ${initialData.originalSender} wrote:\n${quotedBody}`;
            }
            setBody(formattedBody);

            if (accounts.length > 0) {
                // If reply, try to match the account the email was sent to
                // Otherwise default to first account
                const defaultAccount = initialData.accountId
                    ? accounts.find(a => a.id === initialData.accountId)
                    : accounts[0];
                setSelectedAccountId(defaultAccount ? defaultAccount.id : '');
            }
        }
    }, [isOpen, initialData, accounts]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedAccountId) {
            setError("Please select a sending account");
            return;
        }

        setSending(true);
        setError(null);

        try {
            await emailService.sendEmail(auth.currentUser.uid, {
                account_id: parseInt(selectedAccountId),
                to: to,
                subject: subject,
                body: body,
                is_html: false // Simple text for now
            });

            setSuccess(true);
            setTimeout(() => {
                onClose();
                setSuccess(false);
                // Reset form
                setTo('');
                setSubject('');
                setBody('');
            }, 1000);

        } catch (err) {
            console.error("Failed to send:", err);
            setError(err.message || "Failed to send email");
        } finally {
            setSending(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed bottom-0 right-0 md:bottom-8 md:right-8 w-full md:w-[600px] bg-white rounded-t-2xl md:rounded-2xl shadow-2xl z-50 flex flex-col max-h-[90vh] md:max-h-[80vh] border border-gray-100"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl relative overflow-hidden">
                            <h3 className="font-bold text-gray-800">New Message</h3>
                            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Success Overlay */}
                            <AnimatePresence>
                                {success && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-green-500 flex items-center justify-center z-10"
                                    >
                                        <div className="flex items-center space-x-2 text-white font-bold">
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Sent!</span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Body */}
                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
                            {error && (
                                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                                    {error}
                                </div>
                            )}

                            {/* From Account Selector */}
                            <div className="flex items-center space-x-2">
                                <label className="text-sm font-medium text-gray-500 w-16">From:</label>
                                <select
                                    value={selectedAccountId}
                                    onChange={(e) => setSelectedAccountId(e.target.value)}
                                    className="flex-1 border-none bg-gray-50 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 text-gray-700 font-medium"
                                >
                                    {accounts.map(acc => (
                                        <option key={acc.id} value={acc.id}>{acc.email}</option>
                                    ))}
                                </select>
                            </div>

                            {/* To Input */}
                            <div className="flex items-center space-x-2 border-b border-gray-100 pb-2">
                                <label className="text-sm font-medium text-gray-500 w-16">To:</label>
                                <input
                                    type="email"
                                    value={to}
                                    onChange={(e) => setTo(e.target.value)}
                                    placeholder="Recipient"
                                    required
                                    className="flex-1 border-none focus:ring-0 p-0 text-gray-900 placeholder-gray-300"
                                />
                            </div>

                            {/* Subject Input */}
                            <div className="flex items-center space-x-2 border-b border-gray-100 pb-2">
                                <label className="text-sm font-medium text-gray-500 w-16">Subject:</label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Subject"
                                    required
                                    className="flex-1 border-none focus:ring-0 p-0 text-gray-900 font-medium placeholder-gray-300"
                                />
                            </div>

                            {/* Body Textarea */}
                            <textarea
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                placeholder="Write your message here..."
                                required
                                className="w-full h-64 resize-none border-none focus:ring-0 p-0 text-gray-700 leading-relaxed placeholder-gray-300"
                            />
                        </form>

                        {/* Footer */}
                        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl flex justify-between items-center">
                            <button type="button" className="text-gray-400 hover:text-gray-600">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                </svg>
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={sending}
                                className={`
                                    flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white font-medium shadow-lg shadow-indigo-500/20 transition-all
                                    ${sending ? 'bg-indigo-400 cursor-wait' : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98]'}
                                `}
                            >
                                <span>{sending ? 'Sending...' : 'Send'}</span>
                                {!sending && (
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ComposeModal;
