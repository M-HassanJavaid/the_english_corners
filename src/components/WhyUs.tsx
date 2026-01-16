"use client"
import Image from 'next/image'
import React, { useLayoutEffect, useRef } from 'react'
import { UserCheck, Monitor, BookOpen, Users } from "lucide-react";
import WhyUsCard from './WhyUsCard';
import Bold from './Bold';
import { aTextReveal , aWhyUsCard } from '@/gsap';



const whyUsData: {
  title: string;
  description: string;
  Icon: React.ComponentType;
}[] = [
    {
      title: "Experienced & Supportive Instructors",
      description: "Learn from teachers who guide, motivate, and understand every student's needs.",
      Icon: UserCheck,
    },
    {
      title: "Practical English & IT Skills",
      description: "Focus on real communication and hands-on computer skills used in today’s world.",
      Icon: BookOpen,
    },
    {
      title: "Modern Learning Environment",
      description: "Clean classrooms, updated tools, and a professional atmosphere for better learning.",
      Icon: Monitor,
    },
    {
      title: "Student-Centered Growth",
      description: "Personal attention, small batches, and support at every step of your journey.",
      Icon: Users,
    },
  ];


const WhyUs = () => {

  const para = useRef(null)
  const container = useRef(null)

  useLayoutEffect(() => {
    aTextReveal(para.current)
  }, [])

  useLayoutEffect(() => {
    document.querySelectorAll('.whyUsCard').forEach((card) => {
      aWhyUsCard(card , container.current)
    });
  }, [])


  return (
    <section className='p-4 overflow-hidden min-h-screen flex gap-9 justify-center items-center shadow-black max-lg:flex-col'>
      <div className='relative h-[calc(100vh-20px)] w-100 shrink-0 bg-[#B7B7B7] rounded-tr-[80px] rounded-bl-[80px] overflow-hidden max-lg:w-full'>
        <Image fill={true} className='object-cover max-lg:object-contain' src="/why.avif" alt="Due to some error image could not load." />
      </div>
      <div className='max-w-230'>
        <h1 className='font-bold text-4xl max-sm:text-3xl text-(--color-accent)'>
          Why Choose
          <Bold className='text-(--color-secondary) bg-(--color-accent) inline-block p-2 m-2  rounded-tr-3xl rounded-bl-3xl'>
            The English Corners
          </Bold> ?
        </h1>
        <p className='text-xl max-sm:text-lg leading-10 mt-8 ' ref={para}>
          At <span className='font-bold text-(--color-secondary) '>The English Corners</span>, we believe learning should be
          clear, practical, and career-focused. We don’t just
          teach subjects — we build confidence, skills, and a strong foundation for the
          future. Our approach is simple, modern, and designed to help every student succeed
          in real life.</p>
        <div className='flex gap-2 flex-wrap justify-start mt-8' ref={container}>
          {whyUsData.map(p => <WhyUsCard {...p} />)}
        </div>
      </div>
    </section>
  )
}

export default WhyUs