"use client"
import React, { useEffect, useLayoutEffect , useRef } from 'react'
import Button from '@/components/Button'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { aTextReveal } from "@/gsap"



const Hero = () => {

  const heroPara = useRef(null)

  useEffect(() => {
    aTextReveal(heroPara.current)
  }, [])


  return (
    <section className='p-5 bg-(--color-primary) min-h-[calc(100vh-100px)] w-full overflow-hidden flex flex-col justify-center items-center gap-10'>
      <div className='max-sm:mt-6'>
        <h1 className='rtlAnimate text-(--color-accent) text-6xl max-sm:text-5xl -rotate-3 font-extrabold text-center'>Learn English & IT Skills</h1>
        <h1 className='ltrAnimate text-(--color-accent) text-6xl max-sm:text-5xl -rotate-3 font-extrabold text-center'>for a Better Future</h1>
      </div>
      <p ref={heroPara} className='opacity-0 max-w-180 text-center text-(--color-secondary) text-xl leading-10 max-sm:text-lg'>
        <span className='font-bold text-(--color-secondary) '>The English Corners</span> is a modern learning institute focused on building strong 
        English communication and practical IT skills for real-world success. 
        With experienced instructors, hands-on learning, and a supportive environment, 
        we help students gain confidence, improve fluency, and prepare for professional 
        careers — <span className='font-bold text-(--color-secondary)'>We are Tecians</span>.</p>
      <div className='flex gap-3 max-[400px]:flex-col max-[400px]:w-full '>
        <Button href='/contact' className='text-(--color-secondary) max-[400px]:w-full'>Contact Us</Button>
        <Button element='#messageFromDirector' className='text-(--color-secondary) max-[400px]:w-full'>Explore More</Button>
      </div>
    </section>
  )
}

export default Hero