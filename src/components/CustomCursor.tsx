"use client";

import { useEffect, useState, useRef } from 'react';

type Sparkle = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
};

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const sparkleIdRef = useRef(0);
  
  useEffect(() => {
    // Determine whether to use custom cursor (only on devices with pointer)
    const mediaQuery = window.matchMedia("(any-pointer: fine)");
    if (!mediaQuery.matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Add a new sparkle
      if (Math.random() > 0.5) { // Spawn rate control
        const newSparkle = {
          id: sparkleIdRef.current++,
          x: e.clientX - 10 + Math.random() * 20,
          y: e.clientY - 10 + Math.random() * 20,
          size: Math.random() * 4 + 2,
          color: '#FFD700'
        };
        
        setSparkles(prev => [...prev.slice(-15), newSparkle]); // keep max 15
        
        // Remove sparkle after a short time
        setTimeout(() => {
          setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
        }, 500);
      }
    };

    const updateHoverState = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const computedStyle = window.getComputedStyle(target);
      if (computedStyle.cursor === 'pointer' || target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', updateHoverState);
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', updateHoverState);
    };
  }, []);

  return (
    <>
      <div 
        className={`custom-cursor shadow-none ${hovering ? 'hovering' : ''} hidden md:block`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full transform -rotate-45" style={{ filter: 'drop-shadow(0px 0px 4px rgba(255, 215, 0, 0.5))' }}>
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
          <line x1="16" y1="8" x2="2" y2="22"></line>
          <line x1="17.5" y1="15" x2="9" y2="15"></line>
        </svg>
      </div>

      {/* Sparkles Layer */}
      <div className="fixed inset-0 pointer-events-none z-[9998] hidden md:block overflow-hidden">
        {sparkles.map(s => (
          <div
            key={s.id}
            className="absolute rounded-full animate-fade-out"
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              boxShadow: `0 0 ${s.size * 2}px ${s.color}`
            }}
          />
        ))}
      </div>
    </>
  );
}
