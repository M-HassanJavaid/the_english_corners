"use client"
import React, { useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { ArrowBigDown } from 'lucide-react';

const MagneticButton = ({ children } : {children : string}) => {
  const ref = useRef<HTMLButtonElement>(null);

  // Define spring physics for the "wobble" elastic effect
  const springConfig = { damping: 15, stiffness: 150, mass: 0.2 };
  
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();

    // Calculate mouse position relative to center of the button
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Movement strength (0.35 means it moves 35% of the distance to the mouse)
    const moveX = (clientX - centerX) * 0.35;
    const moveY = (clientY - centerY) * 0.35;

    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    // Snap back to original position
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className="
        border-2 border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-secondary)]
        h-50 aspect-square text-2xl p-10
        italic rounded-full flex justify-center items-center gap-6 flex-col
        transition-colors duration-300 hover:shadow-2xl hover:shadow-[var(--color-accent)]/20
        cursor-pointer
      "
    >
      {/* pointer-events-none ensures child elements don't disrupt mouse tracking */}
      <span className="font-bold  pointer-events-none">{children}</span>
      
      <div className="pointer-events-none">
        <ArrowBigDown 
          size={40} 
          className="animate-bounce" 
        />
      </div>
    </motion.button>
  );
};

export default MagneticButton;