import React from 'react';

interface WaitlistButtonProps {
  variant?: 'black' | 'white';
  className?: string;
}

const WaitlistButton: React.FC<WaitlistButtonProps> = ({ variant = 'black', className = '' }) => {
  const isWhite = variant === 'white';
  
  return (
    <button className={`relative group cursor-pointer ${className}`}>
      {/* Outer Border Layer */}
      <div className="absolute inset-0 rounded-full border-[0.6px] border-white/40 group-hover:border-white/80 transition-colors" />
      
      {/* Inner Pill */}
      <div className={`relative mx-[0.6px] my-[0.6px] rounded-full px-[29px] py-[11px] overflow-hidden ${isWhite ? 'bg-white' : 'bg-black'}`}>
        {/* Top Glow/Streak Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[20%] bg-gradient-to-b from-white/20 to-transparent blur-[4px]" />
        
        {/* Text */}
        <span className={`relative text-[14px] font-medium tracking-tight ${isWhite ? 'text-black' : 'text-white'}`}>
          Join Waitlist
        </span>
      </div>
    </button>
  );
};

export default WaitlistButton;
