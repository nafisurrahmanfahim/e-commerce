import React, { useState } from 'react'
import Container from './Container'
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { CiSearch } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { FaCartArrowDown } from "react-icons/fa";


const Navbar = () => {
  let [categoryShow, setCategoryShow] = useState(false);

  let handleShow = () => {
    setCategoryShow(!categoryShow);
  }

  return (
    <div className='bg-[#ebebe9] py-[25px]'>
      <Container>
        <div className="flex justify-between items-center">
          <div className="w-[30%] relative">
            <div className="flex items-center gap-x-3 cursor-pointer" onClick={handleShow}>
              <HiOutlineMenuAlt2 />
              <h3>Shop by Category</h3>
            </div>
            {categoryShow &&
            <div className="absolute top-[50px] left-0 w-[300px]">
              <ul className="bg-[#262626] py-5">
                <li className="relative text-[rgb(255,255,255,70%)] py-1 pl-5 
                 hover:pl-10 transition-all duration-300 ease-in-out 
                 hover:text-white cursor-pointer
                 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full 
                 after:bg-[rgb(255,255,255,0.7)] after:scale-x-0 after:origin-left 
                 after:transition-transform after:duration-700 
                 hover:after:scale-x-100">
                  Accessories
                </li>

                <li className="relative text-[rgb(255,255,255,70%)] py-1 pl-5 
                 hover:pl-10 transition-all duration-300 ease-in-out 
                 hover:text-white cursor-pointer
                 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full 
                 after:bg-[rgb(255,255,255,0.7)] after:scale-x-0 after:origin-left 
                 after:transition-transform after:duration-700  
                 hover:after:scale-x-100">
                  Furniture
                </li>

                <li className="relative text-[rgb(255,255,255,70%)] py-1 pl-5 
                 hover:pl-10 transition-all duration-300 ease-in-out 
                 hover:text-white cursor-pointer
                 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full 
                 after:bg-[rgb(255,255,255,0.7)] after:scale-x-0 after:origin-left 
                 after:transition-transform after:duration-700 
                 hover:after:scale-x-100">
                  Electronics
                </li>

                <li className="relative text-[rgb(255,255,255,70%)] py-1 pl-5 
                 hover:pl-10 transition-all duration-300 ease-in-out 
                 hover:text-white cursor-pointer
                 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full 
                 after:bg-[rgb(255,255,255,0.7)] after:scale-x-0 after:origin-left 
                 after:transition-transform after:duration-700 
                 hover:after:scale-x-100">
                  Clothes
                </li>

                <li className="relative text-[rgb(255,255,255,70%)] py-1 pl-5 
                 hover:pl-10 transition-all duration-300 ease-in-out 
                 hover:text-white cursor-pointer
                 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full 
                 after:bg-[rgb(255,255,255,0.7)] after:scale-x-0 after:origin-left 
                 after:transition-transform after:duration-700
                 hover:after:scale-x-100">
                  Bags
                </li>
              </ul>

            </div>}
          </div>


          <div className="w-[40%] relative">
            <input type="search" placeholder='search' className='w-full h-[50px] border-2 border-[262626] pl-4 rounded-lg' />
            <div className="absolute top-[50%] translate-y-[-50%] right-[20px]">
              <CiSearch />
            </div>
          </div>
          <div className="w-[30%]">
            <div className="flex justify-end gap-x-6 items-center">
              <div className="flex">
                <FaUser />
                <IoMdArrowDropdown />
              </div>
              <FaCartArrowDown />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Navbar
