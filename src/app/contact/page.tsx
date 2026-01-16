"use client"
import AlertBox from '@/components/AlertBox'
import ContactSection from '@/components/ContactSection'
import React, { Suspense, useState } from 'react'

const page = () => {

  const [alertMessage, setAlertMessage] = useState('')



  return (
    <Suspense>
    <main>
      <ContactSection setAlertMessage={setAlertMessage} />
      <AlertBox message={alertMessage} okFunc={()=> setAlertMessage('')} />
    </main>

    </Suspense>
  )
}

export default page