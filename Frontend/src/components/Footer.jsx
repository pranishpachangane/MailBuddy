import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pb-12 pt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center cursor-pointer mb-4">
                            <div className="w-8 h-8 mr-2 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 overflow-hidden">
                                <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-0.5" />
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-gray-900">
                                MailBuddy
                            </span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Making email smarter, one inbox at a time. Join the revolution of productivity and regain your peace of mind.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold text-gray-900 tracking-wider uppercase mb-4">Product</h3>
                        <ul className="space-y-3">
                            {['Features', 'Security', 'Roadmap'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-gray-500 hover:text-indigo-600 hover:translate-x-1 transition-all inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold text-gray-900 tracking-wider uppercase mb-4">Company</h3>
                        <ul className="space-y-3">
                            {['About', 'Blog', 'Careers', 'Press'].map((item) => (
                                <li key={item}>
                                    <a href="/about" className="text-sm text-gray-500 hover:text-indigo-600 hover:translate-x-1 transition-all inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
                        <ul className="space-y-3">
                            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-sm text-gray-500 hover:text-indigo-600 hover:translate-x-1 transition-all inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>
                        &copy; 2026 MailBuddy Email Assistant. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {['Twitter', 'GitHub', 'LinkedIn'].map((item) => (
                            <a key={item} href="#" className="hover:text-gray-800 transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
