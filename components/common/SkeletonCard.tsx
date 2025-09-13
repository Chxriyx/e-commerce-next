import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden relative h-[480px]">
      {/* Skeleton for the image */}
      <div className="w-full h-[353px] bg-gray-100 animate-pulse"></div>
      
      {/* Skeleton for the content */}
      <div className="absolute bottom-0 left-0 right-0 bg-white p-4">
        <div className="flex justify-between items-center">
          {/* Title skeleton */}
          <div className="h-6 bg-gray-100 rounded w-2/3 animate-pulse"></div>
          
          {/* Up arrow skeleton */}
          <div className="w-6 h-6 bg-gray-100 rounded-full animate-pulse"></div>
        </div>
        
        {/* Price skeleton */}
        <div className="flex items-center mt-2">
          <div className="h-8 bg-gray-100 rounded w-1/4 animate-pulse"></div>
          <div className="h-6 bg-gray-100 rounded w-1/5 ml-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;