import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { auth } from '../config/firebase';
import { emailService } from '../services/emailService';
import EmailDetail from '../components/EmailDetail';
import ThreadView from '../components/ThreadView';
import ReplySuggestions from '../components/ReplySuggestions';
import ComposeModal from '../components/ComposeModal';
import { motion } from 'framer-motion';

const EmailDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileThreadOpen, setIsMobileThreadOpen] = useState(false);
    const [email, setEmail] = useState(null);
    const [thread, setThread] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Compose State
    const [isComposeOpen, setIsComposeOpen] = useState(false);
    const [composeData, setComposeData] = useState({});
    const [accounts, setAccounts] = useState([]);

    // Fetch accounts for compose
    useEffect(() => {
        const fetchAccounts = async () => {
            const user = auth.currentUser;
            if (user) {
                try {
                    const fetchedAccounts = await emailService.getAccounts(user.uid);
                    setAccounts(fetchedAccounts);
                } catch (e) {
                    console.error("Failed to fetch accounts for compose", e);
                }
            }
        };
        fetchAccounts();
    }, []);

    useEffect(() => {
        const fetchEmailData = async () => {
            setLoading(true);
            try {
                const user = auth.currentUser;
                if (!user) {
                    setError("User not authenticated");
                    return;
                }

                // Fetch current email and its thread
                const [emailData, threadData] = await Promise.all([
                    emailService.getEmailDetail(id, user.uid),
                    emailService.getEmailThread(id, user.uid)
                ]);

                setEmail(emailData);
                setThread(threadData);
                setError(null);
            } catch (err) {
                console.error("Failed to load email", err);
                setError("Failed to load email. It might not exist.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmailData();
    }, [id]);

    const handleSelectEmail = (emailId) => {
        navigate(`/email/${emailId}`, { state: location.state }); // Preserve state
        setIsMobileThreadOpen(false); // Close mobile drawer on selection
    };

    const handleBack = () => {
        const fromTab = location.state?.fromTab || 'inbox';
        navigate(`/dashboard?tab=${fromTab}`);
    };

    const handleComposeOpen = (data = {}) => {
        setComposeData(data);
        setIsComposeOpen(true);
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this email?")) return;

        try {
            const user = auth.currentUser;
            if (user) {
                await emailService.deleteEmail(id, user.uid);
                navigate(-1); // Go back
            }
        } catch (error) {
            console.error("Failed to delete email", error);
            alert("Failed to delete email");
        }
    };

    return (
        <div className="h-screen bg-[#F3F4F6] flex flex-col overflow-hidden font-sans">
            {/* Top Navigation Bar (Global) - Light Glass Theme */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 md:px-6 py-3 flex items-center justify-between z-20 shrink-0 shadow-sm transition-all">
                <div className="flex items-center space-x-3 md:space-x-4">
                    <button
                        onClick={handleBack}
                        className="p-2 -ml-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors group"
                        title="Back to Inbox"
                    >
                        <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>

                    <div className="h-6 w-px bg-gray-300 hidden md:block"></div>

                    <h1 className="text-lg font-bold text-gray-900 tracking-tight flex items-center truncate">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200 mr-3 hidden md:flex overflow-hidden">
                            <img src="/logo.png" alt="MailBuddy Logo" className="w-full h-full object-contain p-0.5" />
                        </div>
                        MailBuddy
                    </h1>
                </div>

                <div className="flex items-center space-x-4 text-sm">
                    {/* Mobile Thread Toggle */}
                    {thread.length > 1 && (
                        <button
                            onClick={() => setIsMobileThreadOpen(!isMobileThreadOpen)}
                            className="md:hidden p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    )}

                    <div className="flex items-center space-x-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-gray-900">{email?.sender.split('<')[0].replace(/"/g, '')}</p>
                            <p className="text-xs text-gray-500 truncate max-w-[150px]">{email?.sender.match(/<([^>]+)>/)?.[1]}</p>
                        </div>
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white shrink-0">
                            {email?.sender.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden relative">
                {/* Mobile Overlay for Sidebar */}
                {isMobileThreadOpen && (
                    <div
                        className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-20 md:hidden transition-opacity"
                        onClick={() => setIsMobileThreadOpen(false)}
                    />
                )}

                {/* Left Pane: Thread List */}
                <aside className={`
                    bg-white border-r border-gray-200 flex flex-col z-30
                    absolute inset-y-0 left-0 w-80 shadow-2xl md:shadow-none transition-transform duration-300 transform
                    md:relative md:translate-x-0 md:w-80 lg:w-96
                    ${isMobileThreadOpen ? 'translate-x-0' : '-translate-x-full'}
                `}>
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 backdrop-blur-sm">
                        <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                            </svg>
                            <h2 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">Thread</h2>
                        </div>
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{thread.length}</span>
                        {/* Close button for mobile */}
                        <button onClick={() => setIsMobileThreadOpen(false)} className="md:hidden text-gray-400 hover:text-gray-600">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
                        <ThreadView
                            threadEmails={thread}
                            currentEmailId={parseInt(id)}
                            onSelectEmail={handleSelectEmail}
                        />
                    </div>
                </aside>

                {/* Right Pane: Reading View */}
                <main className="flex-1 bg-[#F3F4F6] flex flex-col relative overflow-hidden min-w-0">
                    {/* Toolbar */}
                    <div className="bg-white/80 backdrop-blur border-b border-gray-200 px-4 md:px-8 py-3 flex justify-between items-center z-10 sticky top-0 shrink-0 shadow-sm">
                        <div className="flex space-x-2 md:space-x-3">
                            <button
                                onClick={() => handleComposeOpen({
                                    to: email?.sender.match(/<([^>]+)>/)?.[1] || email?.sender,
                                    subject: `Re: ${email?.subject}`,
                                    replyTo: true,
                                    originalSender: email?.sender,
                                    originalDate: email?.date,
                                    originalBody: email?.body_text || '',
                                    accountId: email?.account_id
                                })}
                                className="p-2.5 bg-white border border-gray-200/80 rounded-xl text-gray-600 shadow-sm hover:shadow-md hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all duration-200 group relative"
                                title="Reply"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                            </button>
                            <button
                                className="p-2.5 bg-white border border-gray-200/80 rounded-xl text-gray-600 shadow-sm hover:shadow-md hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all duration-200"
                                title="Reply All"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6m2-5l7 7-7 7" /></svg>
                            </button>
                            <button
                                onClick={() => handleComposeOpen({
                                    subject: `Fwd: ${email?.subject}`,
                                    replyTo: true,
                                    originalSender: email?.sender,
                                    originalDate: email?.date,
                                    originalBody: email?.body_text || '',
                                    accountId: email?.account_id
                                })}
                                className="p-2.5 bg-white border border-gray-200/80 rounded-xl text-gray-600 shadow-sm hover:shadow-md hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all duration-200"
                                title="Forward"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" /></svg>
                            </button>
                        </div>
                        <div className="flex space-x-2 md:space-x-3">
                            <button
                                className="p-2.5 bg-white border border-gray-200/80 rounded-xl text-gray-500 shadow-sm hover:shadow-md hover:border-amber-200 hover:text-amber-600 hover:bg-amber-50/50 transition-all duration-200"
                                title="Mark Unread"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </button>
                            <button
                                onClick={handleDelete}
                                className="p-2.5 bg-white border border-gray-200/80 rounded-xl text-gray-500 shadow-sm hover:shadow-md hover:border-red-200 hover:text-red-600 hover:bg-red-50/50 transition-all duration-200"
                                title="Delete"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* Email Content Area */}
                    <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="max-w-5xl mx-auto space-y-6 pb-10"
                        >
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
                                <EmailDetail
                                    email={email}
                                    onReply={handleComposeOpen}
                                    onForward={handleComposeOpen}
                                />
                            </div>

                            {/* Suggestions outside the card for differentiation */}
                            {email && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="mt-6"
                                >
                                    <ReplySuggestions emailId={email.id} />
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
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

export default EmailDetailPage;
