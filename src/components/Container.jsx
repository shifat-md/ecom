import React from 'react'

const Container = ({children}) => {
  return (
    <div className='container px-2 lg:px-4 xl:px-0'>
        {children}
    </div>
  )
}

export default Container