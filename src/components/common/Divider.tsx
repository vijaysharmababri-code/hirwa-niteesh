import React from 'react';

interface DividerProps {
  withFlower?: boolean;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({ withFlower = false, className = '' }) => {
  if (withFlower) {
    return (
      <div className={`my-4 flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-400 shadow-sm" />
        <span className="text-amber-500 text-lg [text-shadow:_0_1px_4px_rgba(197,139,46,0.4)]">
          ❀
        </span>
        <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-400 shadow-sm" />
      </div>
    );
  }

  return (
    <div className={`my-3 flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-sm" />
    </div>
  );
};
