
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import DOMPurify from 'dompurify';

const ThreadView = ({ threadEmails = [], currentEmailId, onSelectEmail }) => {
    const [expandedEmailIds, setExpandedEmailIds] = useState(new Set());

    useEffect(() => {
        // Auto-expand current email and latest email
        const newExpanded = new Set();
        if (currentEmailId) newExpanded.add(currentEmailId);
        if (threadEmails.length > 0) newExpanded.add(threadEmails[threadEmails.length - 1].id);
        setExpandedEmailIds(newExpanded);
    }, [currentEmailId, threadEmails]);

    const toggleExpand = (id) => {
        const newExpanded = new Set(expandedEmailIds);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedEmailIds(newExpanded);
    };

    if (!threadEmails || threadEmails.length === 0) {
        return <div className="p-4 text-center text-gray-500 text-sm">No other emails in this thread.</div>;
    }

    return (
        <div className="space-y-4 p-2 relative">
            {/* Connector Line Layer */}
            {threadEmails.length > 1 && (
                <div className="absolute top-4 bottom-12 left-[29px] w-0.5 bg-gray-200 -z-10" />
            )}

            {threadEmails.map((email, index) => {
                const isExpanded = expandedEmailIds.has(email.id);
                const isCurrent = email.id === currentEmailId;
                const isLast = index === threadEmails.length - 1;

                return (
                    <div
                        key={email.id}
                        className={`relative transition-all duration-200 ${isCurrent ? 'z-10' : 'z-0'}`}
                    >
                        {/* Connector Dot for each item */}
                        {threadEmails.length > 1 && (
                            <div className="absolute left-[24px] top-6 w-3 h-3 rounded-full bg-white border-2 border-gray-200 -translate-x-1/2 z-0" />
                        )}

                        <div className={`ml-8 border rounded-lg transition-all duration-200 ${isCurrent ? 'border-indigo-500 ring-1 ring-indigo-500 bg-white shadow-md' : 'border-gray-200 hover:border-indigo-300 bg-white'
                            } ${isExpanded ? 'shadow-sm' : ''}`}>
                            {/* Header */}
                            <div
                                className="p-3 cursor-pointer flex justify-between items-start gap-3"
                                onClick={() => {
                                    if (!isCurrent && onSelectEmail) {
                                        onSelectEmail(email.id);
                                    } else {
                                        toggleExpand(email.id);
                                    }
                                }}
                            >
                                <div className="flex items-start gap-3 overflow-hidden flex-1">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm ${isCurrent ? 'bg-indigo-600' : 'bg-gray-400'
                                        }`}>
                                        {email.sender ? email.sender.charAt(0).toUpperCase() : '?'}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex justify-between items-baseline">
                                            <p className={`text-sm truncate mr-2 ${isCurrent ? 'font-bold text-indigo-900' : 'font-medium text-gray-900'}`}>
                                                {email.sender}
                                            </p>
                                            <span className="text-[10px] text-gray-400 whitespace-nowrap shrink-0">
                                                {email.date ? format(new Date(email.date), 'MMM d, h:mm a') : ''}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 truncate">{email.subject}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Content - Only show if current or explicitly expanded */}
                            {(isExpanded || isCurrent) && (
                                <div className="px-3 pb-3 border-t border-gray-100 pt-2 mx-1">
                                    <div
                                        className="prose prose-sm max-w-none text-gray-600 text-sm leading-relaxed"
                                        dangerouslySetInnerHTML={{
                                            __html: DOMPurify.sanitize(email.snippet || email.body_text || "No preview")
                                        }}
                                    />
                                    {!isCurrent && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onSelectEmail(email.id);
                                            }}
                                            className="mt-3 text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 p-1 hover:bg-indigo-50 rounded"
                                        >
                                            View Full Email
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ThreadView;
