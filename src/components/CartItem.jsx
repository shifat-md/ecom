import React from 'react'
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";

const CartItem = ({imgSrc,title,price,subTotal}) => {
    return (
        <div>
            <div className='flex items-center py-6 px-10 rounded-sm  shadow-sm'>
                <div className='flex gap-5 items-center w-[32%]'>
                    <img className='size-13.5' src={imgSrc} alt="" />
                    <h4>{title}</h4>
                </div>
                <div className='w-[30%]'>
                    <h4>{price}</h4>
                </div>
                <div className='w-[33%]'>
                    <div className='flex gap-2 items-center w-18 border rounded-sm py-1.5 px-3'>
                    <h4>01</h4>
                    <div>
                        <MdOutlineKeyboardArrowUp />
                        <MdOutlineKeyboardArrowDown />
                    </div>
                </div>
                </div>
                <h4>${subTotal}</h4>
            </div>
        </div>
    )
}

export default CartItem