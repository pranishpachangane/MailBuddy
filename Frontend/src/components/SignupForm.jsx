import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';

const SignupForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState(null);

    const validate = (values) => {
        const newErrors = {};
        if (!values.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(values.email)) {
            newErrors.email = 'Email format is invalid';
        }

        if (!values.password) {
            newErrors.password = 'Password is required';
        } else if (values.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (apiError) setApiError(null);

        if (touched[name]) {
            const validationErrors = validate({ ...formData, [name]: value });
            setErrors(prev => ({ ...prev, [name]: validationErrors[name] }));
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const validationErrors = validate(formData);
        setErrors(prev => ({ ...prev, [name]: validationErrors[name] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate(formData);
        setErrors(validationErrors);
        setTouched({ email: true, password: true });

        if (Object.keys(validationErrors).length === 0) {
            setIsLoading(true);
            setApiError(null);
            try {
                await createUserWithEmailAndPassword(auth, formData.email, formData.password);
                console.log('Account created successfully');
                navigate('/login');
            } catch (error) {
                console.error("Signup error:", error);
                let errorMessage = "Failed to create account. Please try again.";
                if (error.code === 'auth/email-already-in-use') {
                    errorMessage = "This email is already registered. Please log in instead.";
                } else if (error.code === 'auth/weak-password') {
                    errorMessage = "Password is too weak.";
                } else if (error.code === 'auth/invalid-email') {
                    errorMessage = "Invalid email address.";
                }
                setApiError(errorMessage);
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="w-full">
            {/* Header - REMOVED (Handled in Signup.jsx for better layout control) */}

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                {/* Social Login */}
                <div className="grid grid-cols-1 gap-3 mb-6">
                    <button type="button" className="w-full inline-flex justify-center items-center py-3.5 px-4 rounded-2xl shadow-sm bg-white text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                        onClick={() => alert("Google Auth coming soon!")}
                    >
                        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        <span>Sign up with Google</span>
                    </button>
                </div>

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-3 bg-white text-gray-400 font-medium">or with email</span>
                    </div>
                </div>

                <AnimatePresence>
                    {apiError && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="rounded-xl bg-red-50 p-4 border border-red-100 flex items-start overflow-hidden"
                        >
                            <svg className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            <h3 className="text-sm font-medium text-red-800">{apiError}</h3>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email address
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                disabled={isLoading}
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`appearance-none block w-full px-4 py-3.5 border ${errors.email && touched.email
                                        ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
                                        : 'border-gray-200 text-gray-900 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500'
                                    } rounded-xl transition-all duration-200 ease-in-out`}
                                placeholder="name@company.com"
                            />
                        </div>
                        {errors.email && touched.email && (
                            <p className="mt-2 text-sm text-red-600 font-medium">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                disabled={isLoading}
                                value={formData.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`appearance-none block w-full px-4 py-3.5 border ${errors.password && touched.password
                                        ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
                                        : 'border-gray-200 text-gray-900 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500'
                                    } rounded-xl transition-all duration-200 ease-in-out`}
                                placeholder="Min. 8 characters"
                            />
                        </div>
                        {/* Password Strength Indicator (Simple) */}
                        <div className="mt-2 flex space-x-1 h-1">
                            <div className={`flex-1 rounded-full ${formData.password.length > 0 ? (formData.password.length < 6 ? 'bg-red-400' : 'bg-indigo-400') : 'bg-gray-100'} transition-all duration-300`}></div>
                            <div className={`flex-1 rounded-full ${formData.password.length >= 6 ? 'bg-indigo-400' : 'bg-gray-100'} transition-all duration-300`}></div>
                            <div className={`flex-1 rounded-full ${formData.password.length >= 10 ? 'bg-indigo-400' : 'bg-gray-100'} transition-all duration-300`}></div>
                        </div>

                        {errors.password && touched.password && (
                            <p className="mt-2 text-sm text-red-600 font-medium">
                                {errors.password}
                            </p>
                        )}
                        {!errors.password && (
                            <p className="mt-2 text-xs text-gray-400">
                                Must be at least 6 characters.
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-cyan-500/20 text-sm font-bold text-white 
                            ${isLoading
                                ? 'bg-cyan-400 cursor-not-allowed'
                                : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:to-blue-700 hover:shadow-cyan-500/30 transform hover:-translate-y-0.5'
                            }
                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200`}
                    >
                        {isLoading ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating Account...
                            </span>
                        ) : 'Create Account'}
                    </button>
                </div>
            </form>

            <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                    Already have an account?{' '}
                    <button onClick={() => navigate('/login')} className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                        Log in
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignupForm;
