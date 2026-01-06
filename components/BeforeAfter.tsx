import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeftRight, MoveHorizontal } from 'lucide-react';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  label?: string;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ beforeImage, afterImage, label }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  const handleMouseUp = () => setIsDragging(false);
  const handleTouchEnd = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className="w-full relative select-none">
      
      {/* Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-[500px] md:h-[650px] overflow-hidden rounded-[3rem] cursor-ew-resize shadow-2xl group ring-1 ring-black/5"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
      >
        {/* BACKGROUND LAYER: AFTER IMAGE (The "Good" Result) */}
        <div className="absolute inset-0 w-full h-full">
            <img 
              src={afterImage} 
              alt="After treatment" 
              className="w-full h-full object-cover"
              draggable={false}
            />
            {/* Label nested in background - visible when slider reveals this area */}
            <div className="absolute bottom-8 right-8 z-10">
               <div className="bg-white/90 backdrop-blur-xl text-primary px-6 py-2.5 rounded-full text-sm font-bold tracking-wide shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  After Result
               </div>
            </div>
        </div>

        {/* FOREGROUND LAYER: BEFORE IMAGE (The "Old" State) 
            We apply filters here to simulate the 'before' state if using the same image, 
            or just render the different image. 
            Clipped from the RIGHT side based on slider position.
        */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden bg-white"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          {/* Note: Applying sepia/brightness to simulate 'before' state for perfect alignment demo */}
          <img 
            src={beforeImage} 
            alt="Before treatment" 
            className="absolute inset-0 w-full h-full object-cover filter sepia-[.15] brightness-[.95] contrast-[.9]"
            draggable={false}
          />
           <div className="absolute inset-0 bg-black/10"></div>
           
           {/* Label nested in foreground - clipped with the image */}
           <div className="absolute top-8 left-8 z-10">
               <div className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
                  Before
               </div>
           </div>
        </div>

        {/* Slider Handle Line */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-white/80 z-20 cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Handle Button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.2)] text-primary transform transition-all duration-300 group-hover:scale-110 active:scale-95">
            <ArrowLeftRight size={20} className="text-secondary" />
          </div>
        </div>
      </div>
      
      {/* Caption / Hint */}
      <div className="mt-6 flex justify-center">
          <p className="text-gray-400 text-sm font-medium flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm border border-white/50">
             <MoveHorizontal size={14} />
             Drag slider to compare transformation
          </p>
      </div>
    </div>
  );
};