import React from 'react';

const SkeletonLoader = () => {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden animate-pulse">
            {/* Header Skeleton */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-100 bg-gray-50/80">
                <div className="col-span-1 h-4 bg-gray-200 rounded w-4"></div>
                <div className="col-span-5 h-4 bg-gray-200 rounded w-32"></div>
                <div className="col-span-3 h-4 bg-gray-200 rounded w-24"></div>
                <div className="col-span-1 h-4 bg-gray-200 rounded w-16"></div>
                <div className="col-span-2 h-4 bg-gray-200 rounded w-12 ml-auto"></div>
            </div>

            {/* List Items Skeleton */}
            {[...Array(6)].map((_, i) => (
                <div key={i} className="px-6 py-4 flex items-center md:grid md:grid-cols-12 gap-4 border-b border-gray-50 last:border-none">
                    {/* Mobile Avatar / Checkbox */}
                    <div className="md:col-span-1 flex items-center gap-3">
                        <div className="h-4 w-4 bg-gray-200 rounded hidden md:block"></div>
                        <div className="h-10 w-10 bg-gray-200 rounded-full md:hidden shrink-0"></div>
                    </div>

                    {/* Sender & Preview */}
                    <div className="flex-1 md:col-span-5 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-100 rounded w-1/2 md:hidden"></div>
                    </div>

                    {/* Subject */}
                    <div className="hidden md:block md:col-span-3">
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                    </div>

                    {/* Badge */}
                    <div className="hidden md:block md:col-span-1">
                        <div className="h-6 bg-gray-100 rounded-full w-16"></div>
                    </div>

                    {/* Date */}
                    <div className="hidden md:block md:col-span-2 text-right">
                        <div className="h-4 bg-gray-200 rounded w-12 ml-auto"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SkeletonLoader;
