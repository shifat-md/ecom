import React from 'react'
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { removeReducer , incReducer , decReducer} from '../Slices/ProductSlice'

const CartItem = ({imgSrc,title,price,subTotal,id,quan}) => {

    let dispatch = useDispatch()
    const quantity = Number.isFinite(Number(quan)) ? Number(quan) : 1

    return (
        <div>
            <div className='flex items-center py-6 px-10 rounded-sm  shadow-sm'>
                <div className='flex gap-5 items-center w-[32%] relative'>
                    <span onClick={()=> dispatch(removeReducer(id))} className='cursor-pointer bg-primary size-5 rounded-full text-white flex justify-center items-center absolute top-0 left-0'>x</span>
                    <img className='size-13.5' src={imgSrc} alt="" />
                    <h4>{title}</h4>
                </div>
                <div className='w-[30%]'>
                    <h4>{price}</h4>
                </div>
                <div className='w-[33%]'>
                    <div className='flex justify-between items-center w-18 border rounded-sm py-1.5 px-3'>
                    <h4>{quantity}</h4>
                    <div>
                        <MdOutlineKeyboardArrowUp className='cursor-pointer' onClick={()=> dispatch(incReducer(id))} />
                        <MdOutlineKeyboardArrowDown className='cursor-pointer' onClick={()=> dispatch(decReducer(id))} />
                    </div>
                </div>
                </div>
                <h4>${subTotal}</h4>
            </div>
        </div>
    )
}

export default CartItem