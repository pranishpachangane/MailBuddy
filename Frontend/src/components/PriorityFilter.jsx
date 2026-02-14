import React from 'react';

const PriorityFilter = ({ selected, onSelect }) => {
    return (
        <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 font-medium">Priority:</span>
            <select
                value={selected}
                onChange={(e) => onSelect(e.target.value)}
                className="block w-full text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
                <option value="All">All</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
        </div>
    );
};

export default PriorityFilter;
