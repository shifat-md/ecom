import React, { useEffect, useState } from 'react'
import Container from './Container'
import Logo from '../assets/Logo.png'
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from 'react-redux';
import { ProductReducer } from '../Slices/ProductSlice';
import { FaBars } from "react-icons/fa";

const NavBar = () => {

  let navigate = useNavigate()
  const dispatch = useDispatch()

  const data = useSelector((state) => state.Products.Cart)
  const allData = useSelector((state) => state.Products.value)
  const dataHeart = useSelector((state) => state.Products.Wishlist)

  const [show, setShow] = useState(true)
  const [search, setSearch] = useState("")
  const [filterdata, setFilterdata] = useState([])

  // load products for search when they are not in the store yet (e.g. on Home)
  useEffect(() => {
    if (allData.length === 0) {
      fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then((data) => dispatch(ProductReducer(data.products || [])))
        .catch((error) => console.error('Failed to load products:', error))
    }
  }, [allData.length, dispatch])

  const handleResultClick = (id) => {
    setSearch("")
    setFilterdata([])
    navigate(`/productDetails/${id}`)
  }

  const handleChange = (e) =>{
    const value = e.target.value;
    setSearch(value)
    if (value == ""){
      setFilterdata([])
    }else{
      let filterItems = allData.filter((item)=> item.title.toLowerCase().includes(value.toLowerCase()))
      setFilterdata(filterItems)
    }
  }

  return (
    <>
      <nav className='relative'>
        <Container>
          <div className='flex justify-between items-center py-3 lg:py-7'>
            <div className='w-[20%]'>
              <img src={Logo} alt="" />
            </div>
            <div className={`${show ? "-left-full" : "left-0"} duration-300 ease-linear bg-black lg:bg-transparent lg:text-black text-white w-[80%] z-10 p-3 absolute lg:static top-10 h-dvh lg:h-auto flex flex-col lg:flex-row justify-center space-y-5 lg:justify-between gap-y-5 items-center lg:w-[80%]`}>
              <ul className='flex flex-col lg:flex-row gap-y-5 gap-x-12'>
                <NavLink to="/"><li>Home</li></NavLink>
                <NavLink to="/contact"><li>Contact</li></NavLink>
                <NavLink to="/about"><li>About</li></NavLink>
                <NavLink to="/signup"><li>Sign Up</li></NavLink>
              </ul>
              <div className='lg:flex flex-col lg:flex-row gap-y-5 gap-x-12'>
                <div className='hidden lg:flex relative py-1.75 pl-5 bg-[#F5F5F5]'>
                  <input type="text" value={search} onChange={handleChange} className='pr-17.5' placeholder='What are you looking for?' />
                  <HiOutlineMagnifyingGlass className='absolute top-2 right-3 text-2xl' />
                  <ul className='w-full bg-white text-black absolute top-10'>
                    {
                      filterdata.map((item)=>{
                        return <li onClick={() => handleResultClick(item.id)} className='py-2 px-4 cursor-pointer flex gap-4 items-center' key={item.id}>
                          <img className='w-12.5 h-12.5' src={item.thumbnail} alt="" />
                          {item.title}
                          </li>
                      })
                    }
                  </ul>
                </div>
                <div className='flex gap-4 items-center'>
                  <div onClick={() => navigate("/wishlist")} className='relative cursor-pointer'>
                    <CiHeart className='text-[32px]' />
                    <div className='absolute -right-2 -top-2 text-white bg-primary size-5 rounded-full text-xs flex items-center justify-center'>{dataHeart.length}</div>
                  </div>
                  <div onClick={() => navigate("/cart")} className='relative cursor-pointer'>
                    <IoCartOutline className='text-[32px]' />
                    <div className='absolute -right-2 -top-2 text-white bg-primary size-5 rounded-full text-xs flex items-center justify-center'>{data.length}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className='block lg:hidden'>
              <FaBars onClick={() => setShow(!show)} className='lg:hidden text-xl' />
            </div>
          </div>
        </Container>
        <div className='border-b w-screen text-black'></div>
      </nav>
    </>
  )
}

export default NavBar