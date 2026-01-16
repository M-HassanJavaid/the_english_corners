import React from 'react';
import { Clock, GraduationCap, ArrowRight, ChevronRight } from 'lucide-react';
import AnimatedCard from '@/components/AnimatedCard';
import Link from 'next/link';

interface iCourse {
    category: string;
    title: string;
    description: string;
    duration: string;
    id: string;
}

const CourseCardShort = ({ category, title, description, duration, id }: iCourse) => {
    return (
        <AnimatedCard className='w-70 aspect-square max-sm:aspect-auto'>
            <div className="group h-full w-full bg-(--color-primary) border border-slate-200 rounded-2xl 
                            overflow-hidden hover:border-(--color-accent) transition-all 
                            duration-300  shadow-sm">
                <div className="h-full p-4 flex flex-col ">
                    {/* Top: Category and Icon */}
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-[9px] font-black uppercase tracking-widest text-(--color-accent)">
                            {category}
                        </span>
                        <GraduationCap size={16} className="text-(--color-secondary) opacity-50" />
                    </div>

                    {/* Middle: Title and Shortened Description */}
                    <div className="mb-4 grow">
                        <h3 className="text-xl font-black text-(--color-secondary) leading-tight mb-1">
                            {title}
                        </h3>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug">
                            {description}
                        </p>
                    </div>

                    {/* Bottom: Info and Mini Button */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-1.5 text-(--color-secondary)">
                            <Clock size={12} strokeWidth={3} className="text-(--color-accent)" />
                            <span className="text-[10px] font-bold uppercase">{duration}</span>
                        </div>

                        <Link href={`/contact?course=${id}`}>
                            <button className="cursor-pointer flex items-center text-[10px] uppercase 
                                           tracking-tighter bg-(--color-accent) text-(--color-primary) 
                                           transition-colors p-2 rounded-xl font-semibold hover:bg-(--color-secondary) 
                                           hover:text-(--color-accent)">
                                Enroll Now
                                <ChevronRight size={14} />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </AnimatedCard>

    );
};

export default CourseCardShort;