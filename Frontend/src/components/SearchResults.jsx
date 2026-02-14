import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const SearchResults = ({ results, loading, error }) => {
    const navigate = useNavigate();

    // Helper to get initials and color
    const getAvatar = (name) => {
        const initial = name ? name.charAt(0).toUpperCase() : '?';
        const colors = [
            'bg-blue-100 text-blue-600',
            'bg-green-100 text-green-600',
            'bg-yellow-100 text-yellow-600',
            'bg-purple-100 text-purple-600',
            'bg-pink-100 text-pink-600',
            'bg-indigo-100 text-indigo-600',
        ];
        // Consistent color based on char code
        const colorIndex = name ? name.charCodeAt(0) % colors.length : 0;
        return { initial, colorClass: colors[colorIndex] };
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
                <div className="relative">
                    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
                <p className="mt-6 text-gray-500 font-medium animate-pulse tracking-wide text-sm uppercase">Searching emails...</p>
            </div>
        );
    }

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 px-4"
            >
                <div className="bg-red-50 text-red-500 rounded-full p-4 mb-4 shadow-sm">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <p className="text-gray-900 font-medium mb-1">Search Encountered an Issue</p>
                <p className="text-gray-500 text-sm text-center max-w-sm">{error}</p>
            </motion.div>
        );
    }

    if (!results || results.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 min-h-[400px]"
            >
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                    <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-gray-900 font-medium text-lg">No results found</h3>
                <p className="text-gray-500 mt-2 text-center max-w-xs text-sm">
                    We couldn't find any emails matching your search. Try different keywords.
                </p>
            </motion.div>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.07 // slightly slower stagger for emphasis
            }
        }
    };

    const item = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0 }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mx-1 my-2">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    <h2 className="text-sm font-semibold text-gray-700 tracking-wide">
                        Top Results
                    </h2>
                </div>
                <span className="text-xs font-semibold text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full shadow-sm">
                    {results.length} emails found
                </span>
            </div>

            <motion.div
                className="divide-y divide-gray-50"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {results.map((email) => {
                    const avatar = getAvatar(email.sender);
                    const scorePercent = Math.round(email.relevance_score * 100);

                    return (
                        <motion.div
                            key={email.id}
                            variants={item}
                            onClick={() => navigate(`/email/${email.id}`)}
                            className="group hover:bg-gray-50 transition-all duration-200 cursor-pointer p-5 relative overflow-hidden"
                            whileHover={{ x: 4 }}
                        >
                            {/* Hover Indicator Line */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-200"></div>

                            <div className="flex items-start gap-4">
                                {/* Avatar */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold shadow-sm ${avatar.colorClass}`}>
                                    {avatar.initial}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="text-base font-semibold text-gray-900 truncate pr-2 group-hover:text-indigo-600 transition-colors">
                                            {email.subject || '(No Subject)'}
                                        </h3>

                                        {/* Date */}
                                        <span className="text-xs text-gray-400 whitespace-nowrap pt-1">
                                            {new Date(email.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </span>
                                    </div>

                                    {/* Sender & Match Score Row */}
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-sm font-medium text-gray-700">{email.sender}</span>
                                        <div className={`flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${scorePercent > 80 ? 'bg-green-50 text-green-700 border border-green-100' :
                                                scorePercent > 60 ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                                                    'bg-gray-50 text-gray-600 border border-gray-100'
                                            }`}>
                                            {scorePercent}% Match
                                        </div>
                                    </div>

                                    {/* Snippet */}
                                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                                        {email.snippet}
                                    </p>
                                </div>

                                {/* Hover Arrow */}
                                <div className="hidden sm:flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 transform translate-x-2 group-hover:translate-x-0">
                                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Folder-like Footer effect (purely visual) */}
            <div className="bg-gray-50 py-2 border-t border-gray-100"></div>
        </div>
    );
};

export default SearchResults;
