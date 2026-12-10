import React from 'react'
import Container from './Container'
import BreadCrumbs from './BreadCrumbs'
import CartItem from './CartItem'
import { useSelector } from 'react-redux'
import { NavLink, useNavigate } from "react-router";

const Cart = () => {

    const navigate = useNavigate()
    const handleNavigation = (path) => navigate(path)

    const data = useSelector((state) => state.Products.Cart)
    const subTotal = data.reduce((total, item) => {
        const quantity = Number.isFinite(Number(item.quan)) ? Number(item.quan) : 1
        return total + Number(item.price) * quantity
    }, 0).toFixed(2)


    return (
        <div className='mt-20 mb-35'>
            <Container>
                <BreadCrumbs />
                <div>
                    <div className='flex justify-between py-6 px-10 rounded-sm  shadow-sm'>
                        <h4>Product</h4>
                        <h4>Price</h4>
                        <h4>Quantity</h4>
                        <h4>Subtotal</h4>
                    </div>
                    {
                        data.map((item) => {
                            const quantity = Number.isFinite(Number(item.quan)) ? Number(item.quan) : 1
                            return <CartItem
                                key={item.id}
                                imgSrc={item.thumbnail}
                                id={item.id}
                                quan={quantity}
                                title={item.title}
                                price={item.price}
                                subTotal={Number(item.price * quantity).toFixed(2)}
                            />
                        })
                    }
                </div>

                <div>

                    <div className='flex flex-col sm:flex-row justify-between items-center gap-4 pt-6'>
                        <NavLink to="/shop"><button
                            className='w-full sm:w-auto border border-gray-400 font-semibold px-12 py-4 rounded-sm cursor-pointer hover:bg-primary hover:text-white duration-200'
                        >
                            Return To Shop
                        </button></NavLink>
                        <button className='w-full sm:w-auto border border-gray-400 font-semibold px-12 py-4 rounded-sm cursor-pointer hover:bg-primary hover:text-white duration-200'>
                            Update Cart
                        </button>
                    </div>

                    <div className='flex flex-col lg:flex-row justify-between gap-10 pt-20'>

                        <div className='w-full lg:w-1/2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4'>
                            <input
                                type="text"
                                placeholder='Coupon Code'
                                className='flex-1 border pl-6 pr-4 py-4 text-xl outline-none rounded-md'
                            />
                            <button className='bg-primary text-white px-12 py-4 rounded-md cursor-pointer whitespace-nowrap'>
                                Apply Coupon
                            </button>
                        </div>

                        <div className='w-full lg:w-100 border-2 px-6 py-8 rounded-md'>
                            <h3 className='text-[24px] font-medium pb-3'>Cart Total</h3>
                            <div className='flex justify-between items-center pt-3 pb-3 border-b-2 border-gray-400'>
                                <span className='text-[18px]'>Subtotal:</span>
                                <span className='text-[18px]'>${subTotal}</span>
                            </div>
                            <div className='flex justify-between items-center pt-3 pb-3 border-b-2 border-gray-400'>
                                <span className='text-[18px]'>Shipping:</span>
                                <span className='text-[18px]'>$1</span>
                            </div>
                            <div className='flex justify-between items-center pt-3 pb-3'>
                                <span className='text-[18px]'>Total:</span>
                                <span className='text-[18px]'>
                                    ${(Number(subTotal) + (data.length > 0 ? 1 : 0)).toFixed(2)}
                                </span>
                            </div>
                            <button onClick={() => handleNavigation("/checkout")} className='flex items-center justify-center mx-auto mt-10 px-12 py-4 bg-primary rounded-sm text-white cursor-pointer'>
                                Process to checkout
                            </button>
                        </div>
                    </div>
                </div>

            </Container >
        </div >
    )
}

export default Cart