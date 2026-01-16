'use client'
import React, { ReactNode, useLayoutEffect, useRef } from 'react'
import Bold from './Bold'
import { ArrowBigDown, Workflow } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { aTextReveal } from '@/gsap'

const CoursesHero = () => {

    const para = useRef(null)

    useLayoutEffect(() => {
      aTextReveal(para.current)
    }, [])

    return (
        <section className='min-h-[calc(100vh-100px)] w-[90vw] mx-auto px-3 py-6 flex flex-col gap-3 items-start'>
            <h1 className='text-5xl max-sm:text-4xl font-bold my-4'>Our Courses at<br /><Bold className='mx-0'>The English Corners</Bold></h1>
            <p ref={para} className='text-xl max-sm:text-lg leading-11 max-w-xl '>Explore our professionally designed English and IT
                courses focused on practical skills and real-world success.</p>
            <a href="#courses" className='self-end-safe'>
                <MagneticButton>
                    Explore Now
                </MagneticButton>
            </a>
        </section>
    )
}

export default CoursesHero