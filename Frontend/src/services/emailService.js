const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Bypass ngrok browser warning for all fetch requests to our backend API only
const originalFetch = window.fetch;
window.fetch = function (url, options = {}) {
    const isApiRequest = typeof url === 'string' && (
        url.startsWith('/') || 
        url.includes(API_URL) || 
        url.includes('ngrok-free.dev') || 
        url.includes('127.0.0.1') || 
        url.includes('localhost')
    );
    
    if (isApiRequest) {
        options.headers = {
            ...options.headers,
            'ngrok-skip-browser-warning': '69420'
        };
    }
    return originalFetch(url, options);
};

export const emailService = {
    // Fetch emails with optional filters
    async getEmails(userId, filters = {}) {
        try {
            const params = new URLSearchParams({
                user_id: userId,
                limit: 50,
                ...filters
            });

            const response = await fetch(`${API_URL}/emails?${params}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch emails');
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching emails:', error);
            throw error;
        }
    },

    // Trigger fetch from IMAP for a specific account
    async fetchFromAccount(accountId) {
        try {
            const response = await fetch(`${API_URL}/email-accounts/${accountId}/fetch`, {
                method: 'POST',
            });

            if (!response.ok) {
                throw new Error('Failed to synchronize emails');
            }

            return await response.json();
        } catch (error) {
            console.error('Error syncing account:', error);
            throw error;
        }
    },

    getEmailDetail: async (emailId, userId) => {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}?user_id=${userId}`);
            if (!response.ok) throw new Error('Failed to fetch email detail');
            return await response.json();
        } catch (error) {
            console.error("Error fetching email detail:", error);
            throw error;
        }
    },

    getEmailThread: async (emailId, userId) => {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}/thread?user_id=${userId}`);
            if (!response.ok) throw new Error('Failed to fetch thread');
            return await response.json();
        } catch (error) {
            console.error("Error fetching thread:", error);
            throw error;
        }
    },

    categorizeEmail: async (emailId, userId) => {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}/categorize?user_id=${userId}`, {
                method: 'POST',
            });
            if (!response.ok) throw new Error('Failed to categorize email');
            return await response.json();
        } catch (error) {
            console.error("Error categorizing email:", error);
            throw error;
        }
    },

    prioritizeEmail: async (emailId, userId) => {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}/prioritize?user_id=${userId}`, {
                method: 'POST',
            });
            if (!response.ok) throw new Error('Failed to prioritize email');
            return await response.json();
        } catch (error) {
            console.error("Error prioritizing email:", error);
            throw error;
        }
    },

    // Send Email
    async sendEmail(userId, emailData) {
        try {
            const response = await fetch(`${API_URL}/emails/send?user_id=${userId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.detail || 'Failed to send email');
            }

            return await response.json();
        } catch (error) {
            console.error('Error sending email:', error);
            throw error;
        }
    },

    // Get all connected accounts
    async getAccounts(userId) {
        try {
            const response = await fetch(`${API_URL}/email-accounts?user_id=${userId}`, {
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error('Failed to fetch accounts');
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching accounts:', error);
            throw error;
        }
    },

    // Connect new account
    async connectAccount(userId, accountData) {
        try {
            const response = await fetch(`${API_URL}/email-accounts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: userId,
                    ...accountData,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to connect account');
            }

            return await response.json();
        } catch (error) {
            console.error('Error connecting account:', error);
            throw error;
        }
    },

    // Delete account
    async deleteAccount(accountId) {
        try {
            const response = await fetch(`${API_URL}/email-accounts/${accountId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to disconnect account');
            }

            return true;
        } catch (error) {
            console.error('Error disconnecting account:', error);
            throw error;
        }
    },

    // Semantic Search
    async searchEmails(query, userId) {
        try {
            const params = new URLSearchParams({
                query: query,
                user_id: userId,
                limit: 10
            });

            const response = await fetch(`${API_URL}/search?${params}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Failed to perform search');
            }

            return await response.json();
        } catch (error) {
            console.error('Error searching emails:', error);
            throw error;
        }
    },

    // Get Reply Suggestions
    async getReplySuggestions(emailId, userId) {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}/suggestions?user_id=${userId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({})
            });

            if (!response.ok) {
                throw new Error('Failed to generate suggestions');
            }

            return await response.json();
        } catch (error) {
            console.error('Error generating suggestions:', error);
            throw error;
        }
    },

    // Category Management
    async getCategories(userId) {
        try {
            const response = await fetch(`${API_URL}/categories?user_id=${userId}`);
            if (!response.ok) throw new Error('Failed to fetch categories');
            return await response.json();
        } catch (error) {
            console.error('Error fetching categories:', error);
            throw error;
        }
    },

    async createCategory(categoryData, userId) {
        try {
            const response = await fetch(`${API_URL}/categories?user_id=${userId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(categoryData)
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.detail || 'Failed to create category');
            }
            return await response.json();
        } catch (error) {
            console.error('Error creating category:', error);
            throw error;
        }
    },

    async updateCategory(categoryId, categoryData, userId) {
        try {
            const response = await fetch(`${API_URL}/categories/${categoryId}?user_id=${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(categoryData)
            });
            if (!response.ok) throw new Error('Failed to update category');
            return await response.json();
        } catch (error) {
            console.error('Error updating category:', error);
            throw error;
        }
    },

    async deleteCategory(categoryId, userId) {
        try {
            const response = await fetch(`${API_URL}/categories/${categoryId}?user_id=${userId}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete category');
            return true;
        } catch (error) {
            console.error('Error deleting category:', error);
            throw error;
        }
    },

    // Delete Email
    async deleteEmail(emailId, userId) {
        try {
            const response = await fetch(`${API_URL}/emails/${emailId}?user_id=${userId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete email');
            }
            return true;
        } catch (error) {
            console.error('Error deleting email:', error);
            throw error;
        }
    },

    // Database Management
    async resetDatabase(userId) {
        try {
            const response = await fetch(`${API_URL}/reset-db?user_id=${userId}`, {
                method: 'POST'
            });
            if (!response.ok) throw new Error('Failed to reset database');
            return await response.json();
        } catch (error) {
            console.error('Error resetting database:', error);
            throw error;
        }
    }
};
