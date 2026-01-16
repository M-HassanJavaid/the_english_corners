import React from 'react'
import CourseCard from '@/components/CourseCard';
import coursesData from "@/utils/coursesData"

function CoursesSection() {
  return (
    <section className='p-4 overflow-hidden' id='courses'>
        <h1 className='text-4xl text-(--color-accent) font-bold text-center p-2' >What Courses we offer?</h1>
        <h2 className='text-3xl text-(--color-secondary) px-3 py-6 font-bold italic mt-7'>Computer & IT Courses;</h2>
        <div className='flex justify-around gap-4 items-stretch flex-wrap '>
            {coursesData.filter((c)=> (c.category === "IT & Computer")).map((c)=> <CourseCard key={c.id} {...c}/>)}
        </div>
        <h2 className='text-3xl text-(--color-secondary) px-3 py-6 font-bold italic mt-7'>English Language;</h2>
        <div className='flex justify-around gap-4 items-stretch flex-wrap '>
            {coursesData.filter((c)=> (c.category === "English Language")).map((c)=> <CourseCard key={c.id} {...c}/>)}
        </div>
    </section>
  )
}

export default CoursesSection