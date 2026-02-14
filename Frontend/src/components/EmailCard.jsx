import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PriorityBadge from './PriorityBadge';

const EmailCard = ({ email, activeTab }) => {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(false);

    const onSelect = (e) => {
        setSelected(e.target.checked);
    };

    const onClick = () => {
        navigate(`/email/${email.id}`, { state: { fromTab: activeTab } });
    };

    const getInitialColor = (name) => {
        // More sophisticated pastel palette
        const colors = [
            'bg-rose-100 text-rose-600',
            'bg-orange-100 text-orange-600',
            'bg-amber-100 text-amber-600',
            'bg-emerald-100 text-emerald-600',
            'bg-teal-100 text-teal-600',
            'bg-cyan-100 text-cyan-600',
            'bg-indigo-100 text-indigo-600',
            'bg-violet-100 text-violet-600',
            'bg-fuchsia-100 text-fuchsia-600',
            'bg-pink-100 text-pink-600'
        ];
        const charCode = name ? name.charCodeAt(0) : 0;
        return colors[charCode % colors.length];
    };

    // Derived props
    const { isRead, sender, subject, preview, priority, date } = email;

    return (
        <div
            className={`
                group relative flex flex-col md:grid md:grid-cols-12 gap-2 md:gap-4 px-4 md:px-6 py-4 cursor-pointer transition-all duration-200 border-b border-gray-50
                hover:bg-white hover:shadow-lg hover:shadow-indigo-900/5 hover:-translate-y-px hover:z-10 rounded-lg md:rounded-none
                ${isRead ? 'bg-white/50 opacity-90' : 'bg-white font-medium'}
                ${selected ? 'bg-indigo-50/60' : ''}
            `}
            onClick={onClick}
        >
            {/* Unread Indicator Bar */}
            {!isRead && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-indigo-500 rounded-r-full shadow-sm"></div>
            )}

            {/* Checkbox (Hidden on mobile) */}
            <div className="hidden md:flex col-span-1 items-center pl-1" onClick={(e) => e.stopPropagation()}>
                <input
                    type="checkbox"
                    checked={selected}
                    onChange={onSelect}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4 cursor-pointer transition-colors"
                />
            </div>

            {/* Sender & Date & Account (Mobile Row 1) */}
            <div className="flex md:contents items-center">
                <div className="flex-1 md:flex md:items-center md:col-span-5 space-x-0 md:space-x-3 min-w-0 pr-4">
                    {/* Mobile Avatar/Initial */}
                    <span className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold mr-3 md:mr-0 ${getInitialColor(sender)} transition-colors`}>
                        {sender ? sender.charAt(0) : '?'}
                    </span>
                    <div className="min-w-0 flex-1">
                        <div className={`truncate text-sm md:text-sm ${isRead ? 'text-gray-600 font-medium' : 'text-gray-900 font-bold'}`}>
                            {sender}
                        </div>
                        {email.account_email && (
                            <div className="text-[10px] text-gray-400 truncate">
                                {email.account_email}
                            </div>
                        )}
                    </div>
                </div>
                {/* Date on Mobile */}
                <span className="md:hidden text-xs text-gray-400 whitespace-nowrap">
                    {date}
                </span>
            </div>

            {/* Subject (Mobile Row 2) */}
            <div className="col-span-3 flex items-center min-w-0 mt-2 md:mt-0">
                <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${isRead ? 'text-gray-600' : 'text-gray-900 font-semibold'}`}>
                        {subject || '(No Subject)'}
                    </p>
                    <p className="text-xs text-gray-400 truncate md:hidden">
                        {preview}
                    </p>
                </div>
            </div>

            {/* Priority & Status (Mobile Row 3) */}
            <div className="col-span-1 flex items-center justify-between md:justify-start mt-2 md:mt-0">
                <PriorityBadge priority={priority} />
                {email.category && (
                    <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-gray-100 text-gray-600 ring-1 ring-gray-200">
                        {email.category}
                    </span>
                )}
            </div>

            {/* Date (Desktop) */}
            <div className="hidden md:flex col-span-2 items-center justify-end text-xs font-medium text-gray-500">
                {date}
            </div>

            {/* Hover Actions (Desktop) */}
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center space-x-1 bg-white pl-2 shadow-sm rounded-lg border border-gray-100 p-1">
                <button
                    className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                    title="Archive"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                </button>
                <button
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    title="Delete"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
                <button
                    className="p-1.5 text-gray-400 hover:text-amber-500 hover:bg-amber-50 rounded-md transition-colors"
                    title="Mark as Unread"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default EmailCard;
