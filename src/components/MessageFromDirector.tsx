"use client"
import Image from 'next/image'
import React, { useLayoutEffect , useRef } from 'react'
import Bold from './Bold'
import { aTextReveal } from '@/gsap'

const MessageFromDirector = () => {

  const message = useRef(null)

  useLayoutEffect(() => {
    aTextReveal(message.current)
  }, [])

  return (
    <section id='messageFromDirector' className='bg-(--color-primary) min-h-screen flex flex-col justify-center gap-10'>
      <h1 className='text-4xl max-sm:text-3xl text-center text-(--color-accent) font-bold max-w-260 mx-auto p-3'>
        A Message from
        <Bold>
          Sir Sheriyar Ahmed
        </Bold>
        (Director of The English Corners)
      </h1>
      <p ref={message} className='text-xl max-sm:text-lg p-4 text-center leading-10 max-w-190 mx-auto'>I am <span className='font-bold text-(--color-secondary) '>Sir Sheriyar Ahmed</span>, Director of The English Corners.
        I started this institute with a clear vision — to help students gain
        confidence in English and build strong IT skills that truly matter in today’s
        world. At The English Corners, we focus on quality teaching, practical learning,
        and personal guidance so every student can grow academically and professionally.
        Our goal is simple: to shape skilled, confident individuals ready for real
        opportunities — <span className='font-bold text-(--color-secondary) '>We are Tecians</span>.</p>
    </section>
  )
}

export default MessageFromDirector