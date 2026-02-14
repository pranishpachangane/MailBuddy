import React, { useState } from 'react';
import { emailService } from '../services/emailService';

const ReplySuggestions = ({ emailId }) => {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [generated, setGenerated] = useState(false);

    // Hardcoded user ID for now, similar to other components
    const userId = "3w1Cuz99y5MALSQNsadZDgMasoF3";

    const fetchSuggestions = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await emailService.getReplySuggestions(emailId, userId);
            setSuggestions(data);
            setGenerated(true);
        } catch (err) {
            setError("Failed to generate suggestions. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert("Reply copied to clipboard!");
    };

    if (!generated && !loading) {
        return (
            <div className="mt-6 border-t border-gray-100 pt-4">
                <button
                    onClick={fetchSuggestions}
                    className="flex items-center space-x-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Generate AI Reply Suggestions</span>
                </button>
            </div>
        );
    }

    return (
        <div className="mt-6 border-t border-gray-100 pt-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI Reply Suggestions
            </h3>

            {loading && (
                <div className="flex items-center space-x-2 text-sm text-gray-500 animate-pulse">
                    <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing email and generating replies...</span>
                </div>
            )}

            {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                    {error}
                </div>
            )}

            {!loading && suggestions.length > 0 && (
                <div className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                        <div
                            key={index}
                            onClick={() => copyToClipboard(suggestion)}
                            className="group relative p-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-lg cursor-pointer transition-all duration-200"
                        >
                            <p className="text-gray-700 text-sm font-medium pr-8">{suggestion}</p>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-indigo-600 bg-indigo-100 p-1 rounded transition-opacity">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                </svg>
                            </span>
                        </div>
                    ))}
                    <p className="text-xs text-gray-400 mt-2 text-right">Click a suggestion to copy</p>
                </div>
            )}
        </div>
    );
};

export default ReplySuggestions;
