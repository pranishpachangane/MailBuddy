import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import PriorityFilter from '../components/PriorityFilter';
import AccountFilter from '../components/AccountFilter';
import ComposeModal from '../components/ComposeModal';
import EmailList from '../components/EmailList';
import SearchResults from '../components/SearchResults';
import Sidebar from '../components/Sidebar';
import SkeletonLoader from '../components/SkeletonLoader';
import { emailService } from '../services/emailService';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedPriority, setSelectedPriority] = useState('All');
    const [selectedAccount, setSelectedAccount] = useState('All');
    const [accounts, setAccounts] = useState([]);
    const [emails, setEmails] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    // Derived activeTab directly from URL
    const activeTab = searchParams.get('tab') || 'inbox';
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const loadEmails = async () => {
        try {
            const user = auth.currentUser;
            if (!user) return;

            const filters = {};

            // Map tabs to folders
            if (activeTab === 'inbox') filters.folder = 'INBOX';
            else if (activeTab === 'sent') filters.folder = 'SENT';
            else if (activeTab === 'drafts') filters.folder = 'DRAFTS';
            else if (activeTab === 'labels') filters.folder = 'TRASH'; // We renamed 'labels' to 'trash' in UI but kept id as 'labels' in Sidebar for now, or should update Sidebar id too? 
            // Let's check Sidebar.jsx again. id is still 'labels'. So if activeTab is 'labels', we fetch TRASH.
            // Wait, backend defaults to INBOX if no folder specified.

            if (selectedCategory !== 'All') filters.category = selectedCategory;
            if (selectedPriority !== 'All') filters.priority = selectedPriority;
            if (selectedAccount !== 'All') filters.account_id = selectedAccount;

            const data = await emailService.getEmails(user.uid, filters);
            // Transform data if necessary to match EmailCard props
            // Backend returns: subject, sender, date, body_text, category, priority
            // EmailCard expects: subject, sender, date, preview, category, priority
            const formattedEmails = data.map(e => ({
                ...e,
                preview: e.body_text ? e.body_text.substring(0, 100) + '...' : 'No preview',
                date: new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                priority: e.priority || 'Normal',
                category: e.category || (filters.folder === 'SENT' ? 'Sent' : 'Inbox') // Fallback category logic
            }));

            setEmails(formattedEmails);
            setError(null);
        } catch (error) {
            console.error("Failed to load emails", error);
            setError("Failed to load emails. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const loadData = async () => {
        try {
            const user = auth.currentUser;
            if (!user) return;

            // Load accounts once if not loaded
            if (accounts.length === 0) {
                const accs = await emailService.getAccounts(user.uid);
                setAccounts(accs);
            }
        } catch (error) {
            console.error("Failed to load accounts", error);
        }
    };

    // Initial Load
    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        loadData();
    }, []);

    // Reload when filters or tab change
    useEffect(() => {
        setLoading(true); // Explicitly set loading on tab change
        loadEmails();
    }, [selectedCategory, selectedPriority, selectedAccount, activeTab]);

    const handleRefresh = async () => {
        setRefreshing(true);
        try {
            const user = auth.currentUser;
            if (user) {
                // 1. Get accounts
                const accounts = await emailService.getAccounts(user.uid);
                // 2. Sync each
                await Promise.all(accounts.map(acc => emailService.fetchFromAccount(acc.id)));
                // 3. Reload list
                await loadEmails();
            }
        } catch (error) {
            console.error("Failed to refresh", error);
        } finally {
            setRefreshing(false);
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    // Search State
    const [isSearching, setIsSearching] = useState(false);
    const [searchResults, setSearchResults] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);

    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            setIsSearching(false);
            return;
        }

        setIsSearching(true);
        setSearchLoading(true);
        setSearchError(null);

        try {
            const user = auth.currentUser;
            if (user) {
                const results = await emailService.searchEmails(searchQuery, user.uid);
                setSearchResults(results);
            }
        } catch (err) {
            console.error("Search failed", err);
            setSearchError("Failed to perform search.");
        } finally {
            setSearchLoading(false);
        }
    };

    // Client-side search (fallback or quick filter) - Only used when NOT in semantic search mode
    const filteredEmails = emails.filter((email) => {
        if (isSearching) return true; // processing handled by searchResults
        if (!searchQuery) return true;
        // Simple client-side filter for while typing before hitting enter (optional, can be removed if confusing)
        return (
            (email.sender || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (email.subject || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (email.preview || '').toLowerCase().includes(searchQuery.toLowerCase())
        );
    });

    const handleEmailClick = (emailId) => {
        navigate(`/email/${emailId}`);
    };

    // Compose State
    const [isComposeOpen, setIsComposeOpen] = useState(false);
    const [composeData, setComposeData] = useState({});

    const handleComposeOpen = (data = {}) => {
        setComposeData(data);
        setIsComposeOpen(true);
    };

    const handleTabChange = (tab) => {
        setSearchParams({ tab }); // Update URL
        setIsSidebarOpen(false);
    };

    return (
        <div className="flex h-screen bg-gray-50/50">
            {/* Sidebar (Desktop) */}
            <div className="hidden md:block h-full">
                <Sidebar
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                    onLogout={handleLogout}
                    isOpen={true}
                    onComposeClick={() => handleComposeOpen({})}
                />
            </div>

            {/* Mobile Sidebar */}
            {/* Mobile Sidebar */}
            <div className="md:hidden">
                <Sidebar
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                    onLogout={handleLogout}
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    onComposeClick={() => {
                        handleComposeOpen({});
                        setIsSidebarOpen(false);
                    }}
                />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-full relative">
                {/* Header Region */}
                <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 z-20 sticky top-0">
                    <div className="px-4 py-3 md:px-8 md:py-4">
                        {/* Top Row: Menu, Title, Profile */}
                        <div className="flex items-center justify-between gap-4">
                            {/* Left: Mobile Menu & Title */}
                            <div className="flex items-center space-x-3 md:space-x-4 min-w-max">
                                <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                                <h1 className="text-xl md:text-2xl font-bold text-gray-900 capitalize tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                    {activeTab === 'inbox' ? 'Inbox' : activeTab}
                                </h1>
                            </div>

                            {/* Center: Search Bar (Desktop) */}
                            <div className="hidden md:block flex-1 max-w-2xl px-8">
                                <SearchBar
                                    value={searchQuery}
                                    onChange={(val) => {
                                        setSearchQuery(val);
                                        if (!val) setIsSearching(false);
                                    }}
                                    onSubmit={handleSearch}
                                />
                            </div>

                            {/* Right: Actions & Profile */}
                            <div className="flex items-center space-x-2 md:space-x-4 min-w-max">
                                <button
                                    onClick={handleRefresh}
                                    className={`p-2 rounded-full text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all ${refreshing ? 'animate-spin text-indigo-600 bg-indigo-50' : ''}`}
                                    title="Sync emails"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </button>

                                <div
                                    onClick={() => navigate('/profile')}
                                    className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white cursor-pointer hover:shadow-lg hover:ring-indigo-100 transition-all transform hover:scale-105 overflow-hidden"
                                >
                                    {auth.currentUser?.photoURL ? (
                                        <img src={auth.currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-sm md:text-base">
                                            {auth.currentUser?.displayName ? auth.currentUser.displayName.charAt(0).toUpperCase() : (auth.currentUser?.email ? auth.currentUser.email.charAt(0).toUpperCase() : 'U')}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Middle Row: Search Bar (Mobile Only) */}
                        <div className="md:hidden mt-3 mb-2">
                            <SearchBar
                                value={searchQuery}
                                onChange={(val) => {
                                    setSearchQuery(val);
                                    if (!val) setIsSearching(false);
                                }}
                                onSubmit={handleSearch}
                            />
                        </div>

                        {/* Bottom Row: Filters */}
                        <div className="mt-3 md:mt-4 flex flex-col xl:flex-row gap-3 items-start xl:items-center">
                            <div className="flex flex-wrap gap-2 w-full xl:w-auto items-center">
                                <div className="w-full sm:w-auto min-w-[160px]">
                                    <AccountFilter
                                        accounts={accounts}
                                        selected={selectedAccount}
                                        onSelect={setSelectedAccount}
                                    />
                                </div>
                                <div className="w-full sm:w-auto min-w-[130px]">
                                    <PriorityFilter
                                        selected={selectedPriority}
                                        onSelect={setSelectedPriority}
                                    />
                                </div>
                            </div>

                            {/* Divider (Desktop) */}
                            <div className="hidden xl:block h-8 w-px bg-gray-200 mx-2"></div>

                            {/* Categories */}
                            <div className="flex-1 w-full min-w-0 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
                                <CategoryFilter
                                    selected={selectedCategory}
                                    onSelect={setSelectedCategory}
                                    compact={true} // Add this prop for smaller layout if needed
                                />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Email List Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="max-w-7xl mx-auto"
                    >
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 shadow-sm flex items-center space-x-3">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}

                        {loading ? (
                            <SkeletonLoader />
                        ) : (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 flex flex-col overflow-hidden">
                                {/* List Header */}
                                {!isSearching && (
                                    <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-100 bg-gray-50/80 text-xs font-bold text-gray-500 uppercase tracking-widest backdrop-blur-sm">
                                        <div className="col-span-1 flex items-center">
                                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-colors" />
                                        </div>
                                        <div className="col-span-5 pl-1">Sender</div>
                                        <div className="col-span-3">Subject</div>
                                        <div className="col-span-1">Priority</div>
                                        <div className="col-span-2 text-right">Date</div>
                                    </div>
                                )}
                                <div className="flex-1">
                                    {isSearching ? (
                                        <SearchResults
                                            key={searchQuery}
                                            results={searchResults}
                                            loading={searchLoading}
                                            error={searchError}
                                        />
                                    ) : (
                                        <EmailList
                                            key={`${selectedCategory}-${selectedPriority}-${selectedAccount}-${filteredEmails.length}`}
                                            emails={filteredEmails}
                                            activeTab={activeTab}
                                        />
                                    )}
                                </div>

                                {/* Pagination Placeholder */}
                                {!isSearching && (
                                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                                        <span className="text-sm text-gray-500 font-medium">
                                            Showing <span className="text-gray-900">{filteredEmails.length > 0 ? 1 : 0}</span> to <span className="text-gray-900">{filteredEmails.length}</span> of <span className="text-gray-900">{emails.length}</span> results
                                        </span>
                                        <div className="flex items-center space-x-2">
                                            <button className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-600 hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent" disabled>
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                </svg>
                                            </button>
                                            <button className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-600 hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent" disabled>
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </main>
            </div>
            {/* Compose Modal */}
            <ComposeModal
                isOpen={isComposeOpen}
                onClose={() => setIsComposeOpen(false)}
                initialData={composeData}
                accounts={accounts}
            />
        </div>
    );
};

export default Dashboard;
