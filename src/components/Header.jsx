import React from 'react'
import Container from './Container'
import logo from '../assets/logo.png'

const Header = () => {
  return (
    <div>
      <Container>
        <div className="flex justify-between py-[32px]">
          <div className="">
            <img src={logo} alt="" />
          </div>
          <div className="">
            <ul className='flex font-dm font-bold text-[14px] text-[#767676]'>
              <li className='px-6'>Home</li>
              <li className='px-6'>Shop</li>
              <li className='px-6'>About</li>
              <li className='px-6'>Contacts</li>
              <li className='px-6'>Journal</li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Header
