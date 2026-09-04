import React from 'react'
const SecHead = ({ heading, title }) => {


  return (
    <>
      <div>
        <div className='flex items-center gap-2 lg:gap-4 font-semibold'>
          <div className='w-2.5 lg:w-5 h-5 lg:h-10 bg-primary rounded-sm'></div>
          <h4 className='text-primary'>{title}</h4>
        </div>
        <h2 className='text-[20px] lg:text-[36px] font-semibold mt-2 lg:mt-6'>{heading}</h2>
      </div>
    </>
  )
}

export default SecHead