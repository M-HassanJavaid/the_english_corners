"use client"
import React, { useLayoutEffect, useRef } from 'react'
import AnimatedCard from './AnimatedCard';
import { aWhyUsCard } from '@/gsap';

interface iWhyUsCard {
  title: string;
  description: string;
  Icon: any
}

const WhyUsCard = ({ description, Icon, title }: iWhyUsCard) => {

  
  return (
    <AnimatedCard className='flex-1 w-60 border-[#E6CCB2] items-stretch whyUsCard'>
      <div className="flex gap-4 p-3 h-full bg-white border rounded-2xl hover:bg-[#FDFBF9] transition-colors group">

        {/* Small, focused Icon container */}
        <div className="shrink-0 text-(--color-accent) group-hover:scale-110 transition-transform mt-2">
          <Icon size={25} strokeWidth={3} />
        </div>

        <div className="flex flex-col min-w-0">
          {/* Title: Compact but bold */}
          <h2 className="text-xl max-sm:text-[1rem] mb-2 font-bold text-(--color-secondary) tracking-wide ">
            {title}
          </h2>

          {/* Description: Micro-copy style */}
          <p className="text-xs text-black leading-tight">
            {description}
          </p>
        </div>
      </div>
    </AnimatedCard>
      

  );
};
export default WhyUsCard