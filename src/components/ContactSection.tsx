import React from 'react'
import ContactForm from './ContactForm'
import Bold from './Bold'

const ContactSection = ({ setAlertMessage } : { setAlertMessage : React.Dispatch<React.SetStateAction<string>> }) => {
  return (
    <section className='flex p-5 min-h-[calc(100vh-80px)] justify-around items-center overflow-hidden flex-wrap gap-8'>
        <div className='max-w-lg ltrAnimate'>
            <h1 className='text-5xl max-sm:text-3xl font-extrabold text-(--color-accent)'>Get in Touch with <Bold className='mx-0'>The English Corners</Bold></h1>
            <p className='reveal-text mt-4 text-xl leading-8'>We’re here to guide you. Whether you want to improve your 
                English or build IT skills, our team is ready to help.</p>
        </div>
        <ContactForm setAlertMessage={setAlertMessage} />
    </section>
  )
}

export default ContactSection