import React from 'react';

const AccountFilter = ({ accounts, selected, onSelect }) => {
    return (
        <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 font-medium">Account:</span>
            <select
                value={selected}
                onChange={(e) => onSelect(e.target.value === 'All' ? 'All' : parseInt(e.target.value))}
                className="block w-full text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
                <option value="All">All Accounts</option>
                {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                        {account.email}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default AccountFilter;
