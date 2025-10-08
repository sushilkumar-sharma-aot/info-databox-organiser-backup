import React from 'react';

interface SharedIndicatorProps {
  isShared: boolean;
  viewMode?: 'grid' | 'list';
  className?: string;
}

const SharedIndicator: React.FC<SharedIndicatorProps> = ({ 
  isShared, 
  viewMode = 'grid',
  className = '' 
}) => {
  if (!isShared) return null;

  if (viewMode === 'grid') {
    return (
      <div className={`absolute bottom-2 right-2 ${className}`}>
        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
          </svg>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className={`w-4 h-4 text-green-600 ${className}`}>
      <svg fill="currentColor" viewBox="0 0 20 20">
        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
      </svg>
    </div>
  );
};

export default SharedIndicator;