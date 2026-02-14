import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase';
import { updateProfile } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';

const Profile = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [displayName, setDisplayName] = useState('');
    const [photoURL, setPhotoURL] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', content: '' });

    useEffect(() => {
        if (user) {
            setDisplayName(user.displayName || '');
            setPhotoURL(user.photoURL || '');
            setEmail(user.email || '');
        }
    }, [user]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', content: '' });

        try {
            await updateProfile(auth.currentUser, {
                displayName: displayName,
                photoURL: photoURL
            });
            setMessage({ type: 'success', content: 'Profile updated successfully!' });
        } catch (error) {
            console.error("Error updating profile:", error);
            setMessage({ type: 'error', content: 'Failed to update profile. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#F3F4F6] overflow-hidden font-sans">
            <Sidebar
                activeTab="profile"
                onTabChange={(tab) => navigate(`/dashboard?tab=${tab}`)}
                onLogout={async () => {
                    await auth.signOut();
                    navigate('/');
                }}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0 bg-[#F3F4F6] transition-all duration-300 relative">
                {/* Header */}
                <header className="sticky top-0 z-20 bg-white/75 backdrop-blur-xl border-b border-gray-200/60 shadow-sm transition-all duration-300">
                    <div className="px-4 py-3 md:px-8 md:py-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <button
                                className="mr-3 md:hidden p-2 rounded-xl text-gray-500 hover:text-indigo-600 hover:bg-gray-100/80 transition-all active:scale-95"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                            <h1 className="text-xl md:text-2xl font-bold text-gray-900 capitalize tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                                My Profile
                            </h1>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-2xl mx-auto"
                    >
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
                            <div className="p-8">
                                <form onSubmit={handleUpdateProfile} className="space-y-6">

                                    {/* Avatar Preview */}
                                    <div className="flex flex-col items-center justify-center mb-8">
                                        <div className="relative">
                                            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg ring-4 ring-white overflow-hidden">
                                                {photoURL ? (
                                                    <img src={photoURL} alt="Profile" className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
                                                ) : null}
                                                <span style={{ display: photoURL ? 'none' : 'flex' }}>{displayName ? displayName.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase()}</span>
                                            </div>
                                            <div className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow-md border border-gray-100">
                                                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Status Message */}
                                    {message.content && (
                                        <div className={`p-4 rounded-xl text-sm font-medium flex items-center ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                                            {message.type === 'success' ? (
                                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                            ) : (
                                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            )}
                                            {message.content}
                                        </div>
                                    )}

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
                                            <input
                                                type="text"
                                                value={displayName}
                                                onChange={(e) => setDisplayName(e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-gray-50/50 focus:bg-white"
                                                placeholder="Enter your name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                                            <input
                                                type="text"
                                                value={photoURL}
                                                onChange={(e) => setPhotoURL(e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-gray-50/50 focus:bg-white"
                                                placeholder="https://example.com/avatar.jpg"
                                            />
                                            <p className="mt-1.5 text-xs text-gray-500">Provide a direct link to an image file.</p>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                            <input
                                                type="email"
                                                value={email}
                                                disabled
                                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed"
                                            />
                                            <p className="mt-1.5 text-xs text-gray-400">Email address cannot be changed.</p>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex items-center justify-end">
                                        <button
                                            type="button"
                                            onClick={() => navigate('/dashboard')}
                                            className="mr-3 px-6 py-2.5 rounded-xl text-gray-600 font-medium hover:bg-gray-100 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="px-6 py-2.5 bg-[#111827] text-white font-medium rounded-xl hover:bg-gray-900 transition-all shadow-lg shadow-gray-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center"
                                        >
                                            {loading && (
                                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                            )}
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
};

export default Profile;
