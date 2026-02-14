import React from 'react';
import {
    InboxStackIcon,
    SparklesIcon,
    PencilSquareIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';

const features = [
    {
        name: 'Smart Sorting',
        description: 'Automatically categorize emails into intuitive bundles. Keep your focused inbox clean and handle the rest when you have time.',
        icon: InboxStackIcon,
    },
    {
        name: 'AI-Powered Scheduling',
        description: 'Let MailBuddy negotiate meeting times for you. It understands your calendar and preferences to find the perfect slot.',
        icon: SparklesIcon,
    },
    {
        name: 'Auto-Draft & Reply',
        description: 'Start with a draft. MailBuddy reads the context and suggests professional, accurate replies that sound like you within seconds.',
        icon: PencilSquareIcon,
    },
    {
        name: 'Enhanced Security',
        description: 'Bank-grade encryption and privacy-first architecture ensure your data remains yours. We never sell your personal information.',
        icon: ShieldCheckIcon,
    },
];

const Features = () => {
    return (
        <div id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        A better way to email
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        MailBuddy combines powerful AI with an intuitive interface to transform how you handle email.
                    </p>
                </div>

                <div className="mt-20">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100 hover:border-indigo-100 hover:shadow-lg">
                                <div>
                                    <span className="rounded-lg inline-flex p-3 bg-indigo-50 text-indigo-700 ring-4 ring-white">
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </span>
                                </div>
                                <div className="mt-8">
                                    <h3 className="text-lg font-medium">
                                        <a href="#" className="focus:outline-none">
                                            <span className="absolute inset-0" aria-hidden="true" />
                                            {feature.name}
                                        </a>
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        {feature.description}
                                    </p>
                                </div>
                                <span className="pointer-events-none absolute top-6 right-6 text-gray-300 group-hover:text-gray-400" aria-hidden="true">
                                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20 4h1a1 1 0 00-1-1v1zm-1 12a1 1 0 102 0 1 1 0 00-2 0zm-7-8a1 1 0 00-1 1v1zm-1 12a1 1 0 102 0 1 1 0 00-2 0zm-7-8a1 1 0 00-1 1v1zm-1 12a1 1 0 102 0 1 1 0 00-2 0zM4 4h1a1 1 0 00-1-1v1zm0 12h1a1 1 0 00-1 1v1z" />
                                    </svg>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;
