"use client"
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
}

const testimonials : Testimonial[] = [
  {
    id: 1,
    quote:
      "The English Corners helped me improve my spoken English and confidence. The teachers are supportive and the learning environment is very professional.",
    name: "Ayesha Khan",
    role: "Spoken English Student",
  },
  {
    id: 2,
    quote:
      "I completed the Graphic Designing course and learned practical skills that I can actually use. The classes were clear and well-structured.",
    name: "Ahmed Raza",
    role: "Graphic Designing Student",
  },
  {
    id: 3,
    quote:
      "The IT courses at The English Corners are perfect for beginners. The instructors explain concepts in a simple and easy way.",
    name: "Fatima Noor",
    role: "CIT Student",
  },
  {
    id: 4,
    quote:
      "The IELTS preparation classes helped me understand the exam format and improve my speaking and writing skills.",
    name: "Hassan Ali",
    role: "IELTS Student",
  },
];


const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-play effect
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto px-4 py-12">

      <h1 className='text-4xl text-center mb-7 text-(--color-accent) font-extrabold'>What our student says?</h1>

      <div className="relative overflow-hidden min-h-[300px] flex flex-col justify-center items-center text-center">
        <Quote className="text-black w-12 h-12 mb-6" fill='black' />
        
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            <p className="text-lg  md:text-2xl text-(--color-secondary) font-medium leading-relaxed mb-8">
              "{testimonials[index].quote}"
            </p>
            
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-black">
                {testimonials[index].name}
              </h4>
              <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">
                {testimonials[index].role}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          onClick={prevTestimonial}
          className="cursor-pointer p-2 rounded-full border border-slate-200 text-slate-400 hover:bg-white hover:text-(--color-accent) hover:shadow-md transition-all"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-(--color-accent)" : "w-2 bg-slate-300"
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextTestimonial}
          className="cursor-pointer p-2 rounded-full border border-slate-200 text-slate-400 hover:bg-white hover:text-(--color-accent) hover:shadow-md transition-all"
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;