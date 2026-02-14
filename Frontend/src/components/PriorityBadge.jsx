import React from 'react';

const PriorityBadge = ({ priority }) => {
    const p = (priority || 'Normal').toLowerCase();

    let colorClass = 'bg-gray-50 text-gray-600 ring-1 ring-gray-500/10';

    switch (p) {
        case 'high':
            colorClass = 'bg-red-50 text-red-700 ring-1 ring-red-600/20';
            break;
        case 'medium':
            colorClass = 'bg-yellow-50 text-yellow-700 ring-1 ring-yellow-600/20';
            break;
        case 'low':
            colorClass = 'bg-green-50 text-green-700 ring-1 ring-green-600/20';
            break;
        default:
            colorClass = 'bg-gray-50 text-gray-600 ring-1 ring-gray-500/10';
    }

    return (
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
            {priority || 'Normal'}
        </span>
    );
};

export default PriorityBadge;
