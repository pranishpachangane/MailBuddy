import React, { useEffect, useState } from 'react';
import { emailService } from '../services/emailService';
import { useAuth } from '../context/AuthContext';

const CategoryFilter = ({ selected, onSelect }) => {
    const { user } = useAuth();
    const [categories, setCategories] = useState(['All']);

    useEffect(() => {
        const fetchCategories = async () => {
            if (user) {
                try {
                    const data = await emailService.getCategories(user.uid);
                    // Map to names and add 'All' at the beginning
                    const categoryNames = ['All', ...data.map(c => c.name)];
                    setCategories(categoryNames);
                } catch (error) {
                    console.error("Failed to load categories for filter", error);
                    // Fallback or keep 'All'
                }
            }
        };

        fetchCategories();
    }, [user]);

    return (
        <div className="flex space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border
                        ${selected === category
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;
