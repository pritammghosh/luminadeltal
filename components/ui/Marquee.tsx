import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number; // seconds
  className?: string;
  pauseOnHover?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({ 
  children, 
  direction = 'left', 
  speed = 30, 
  className = '',
  pauseOnHover = false 
}) => {
  const animationClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse';
  
  return (
    <div className={`flex overflow-hidden select-none gap-4 ${className} ${pauseOnHover ? 'group' : ''}`}>
      <div 
        className={`flex shrink-0 min-w-full items-center justify-around gap-4 ${animationClass} ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {children}
      </div>
      <div 
        aria-hidden="true"
        className={`flex shrink-0 min-w-full items-center justify-around gap-4 ${animationClass} ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {children}
      </div>
    </div>
  );
};