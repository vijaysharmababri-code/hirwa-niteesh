import React from 'react';

interface PigeonAnimationProps {
  src?: string;
}

export const PigeonAnimation: React.FC<PigeonAnimationProps> = ({
  src = '/assets/decorations/pigeon.png',
}) => {
  return (
    <>
      {/* Left-to-Right Pigeon */}
      <div className="pigeon-fly-l2r" aria-hidden="true">
        <img
          src={src}
          alt=""
          className="pigeon-sprite w-14 sm:w-20 h-auto object-contain"
        />
      </div>

      {/* Right-to-Left Pigeon */}
      <div className="pigeon-fly-r2l" aria-hidden="true">
        <img
          src={src}
          alt=""
          className="pigeon-sprite w-12 sm:w-16 h-auto object-contain opacity-90"
        />
      </div>
    </>
  );
};
