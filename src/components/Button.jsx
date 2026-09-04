import React from 'react'
const Button = ({children,className}) => {


  return (
    <>
      <button className={`lg:px-12 px-9 py-3 lg:py-4 bg-primary text-white rounded-sm ${className}`}>
        {children}  
      </button>
    </>
  )
}

export default Button