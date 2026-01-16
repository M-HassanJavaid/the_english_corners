import React from 'react'
import Button from './Button'

const AlertBox = ({ message = 'Something went wrong!', okFunc }: { message: string, okFunc: React.MouseEventHandler<HTMLButtonElement> }) => {

  if (!message) return null;

  return (
    <div className='fixed inset-0 h-screen w-screen bg-(--color-secondary)/40 backdrop-blur-sm flex justify-center items-center z-[100] p-4'>
      {/* Modal Card */}
      <div className='bg-(--color-primary) border-t-4 border-(--color-accent) w-full max-w-md p-8 shadow-2xl flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-300'>
        
        {/* Icon or Label */}
        <div className='bg-(--color-accent)/10 px-3 py-1 rounded-full'>
          <span className='text-(--color-accent) text-xs font-black uppercase tracking-widest'>Notification</span>
        </div>

        {/* Message */}
        <p className='text-xl md:text-2xl text-(--color-secondary) font-bold text-center leading-tight'>
          {message}
        </p>

        {/* Action Button */}
        <div className="w-full pt-2">
           <Button 
             onClick={okFunc} 
             className="w-full py-4 bg-(--color-accent) text-(--color-secondary) font-black uppercase tracking-tighter hover:scale-[1.02] transition-transform"
           >
             Understood
           </Button>
        </div>
      </div>
    </div>
  )
}

export default AlertBox