"use client"

import { CircleChevronDown } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react'

const Navbar = () => {

  const [navOpen, setNavOpen] = useState(false);

  let navStyles = `flex max-sm:w-full w-[90vw] mx-auto rounded-b-2xl 
                   justify-between bg-(--color-secondary) text-(--color-primary) h-20 
                   items-center py-4 px-8 isolate relative max-sm:overflow-hidden 
                   max-sm:items-start z-20 transition-all`;

  return (
    <nav className={`${navStyles} ${ navOpen ? 'max-sm:h-50' : 'max-sm:h-16'}`} >

      <h1 className='text-xl whitespace-nowrap italic text-(--color-accent) font-extrabold max-sm:mt-1 relative z-10 shrink max-[320px]:text-[15px]'>The English Corners</h1>
      <CircleChevronDown
        size={35}
        className={`hidden max-sm:block relative z-10 transition-all shrink-0 ${navOpen ? 'rotate-180' : 'rotate-none'}`}
        onClick={() => setNavOpen(!navOpen)}
      />

      <ul className='flex gap-3 w-full max-w-60 justify-between 
                     max-sm:absolute max-sm:top-0 max-sm:left-0 max-sm:pt-18
                     max-sm:flex-col max-sm:items-center max-sm:max-w-full max-sm:text-lg 
                     max-sm:p-3'>
        <li>
          <Link href='/' >
            Home
          </Link>
        </li>
        <li>
          <Link href='/courses'>
            Courses
          </Link>
        </li>
        <li>
          <Link href='/contact'>
            Contact Us
          </Link>
        </li>
      </ul>

      <div className="absolute -left-5 top-0 w-5 h-5 bg-(--color-secondary) 
                      before:content-[''] before:absolute before:inset-0 
                      before:rounded-tr-full before:bg-(--color-primary)">
      </div>

      <div className="absolute -right-5 top-0 w-5 h-5 bg-(--color-secondary) 
                      before:content-[''] before:absolute before:inset-0 
                      before:rounded-tl-full before:bg-(--color-primary)">
      </div>

      {/* <ul className={`hidden max-sm:block absolute w-full ${navOpen ? 'h-[202px]' : 'h-0'} overflow-hidden w-screen top-0 left-0 
                      bg-(--color-secondary) z-5 pt-16 text-lg font-extralight text-center transition-all`}>
        <li className='py-2 border-t-2 border-t-(--color-primary)'>
          <Link href='/'>Home</Link>
        </li>
        <li className='py-2 border-t-2 border-t-(--color-primary)'>
          <Link href='/courses'>Courses</Link>
        </li>
        <li className='py-2 border-t-2 border-t-(--color-primary)'>
          <Link href='/contact'>Contact us</Link>
        </li>
      </ul> */}
    </nav>
  );
};

export default Navbar