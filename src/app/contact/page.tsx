"use client"
import AlertBox from '@/components/AlertBox'
import ContactSection from '@/components/ContactSection'
import React, { useState } from 'react'

const page = () => {

  const [alertMessage, setAlertMessage] = useState('')



  return (
    <main>
      <ContactSection setAlertMessage={setAlertMessage} />
      <AlertBox message={alertMessage} okFunc={()=> setAlertMessage('')} />
    </main>
  )
}

export default page