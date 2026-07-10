import React from 'react'

const Counter = () => {
  return (
    <div className='flex w-full items-center justify-center gap-10'>
      <div className='bg-emerald-500 text-white p-2 rounded-lg active:scale-70 transition-transform duration-300 cursor-pointer'>Increase</div>
      <div className='bg-emerald-500 text-white p-2 rounded-lg active:scale-70 transition-transform duration-300 cursor-pointer'>Decrease</div>
    </div>
  )
}

export default Counter