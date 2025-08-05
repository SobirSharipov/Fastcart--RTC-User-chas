import React from 'react'
import { Link, Outlet } from 'react-router'
import Menu from '../../component/menu'
import img from '../../../../shared/images/img.png'
import img1 from '../../../../shared/images/img1.png'
import logo from '../../../../shared/images/logo.svg'

const Layout = () => {
  return (
    <div>
      <header className='bg-[#1C2536] text-white flex justify-between items-center p-[10px] lg:p-[20px]'>
        <div className='flex items-center lg:gap-[30px]'>
        <Menu />
        <img src={logo} alt="" className='lg:w-[20%] w-[50%]'/>
        <div className='lg:flex hidden border rounded items-center w-[60%] '>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input type="text" placeholder='Search...'  className='p-[10px] w-full'/>
        </div>
        </div>
        <div className='flex items-center gap-[10px] lg:gap-[20px]'>
          <img src={img} alt="" className='lg:block hidden'/>
          <img src={img1} alt="" />
          <select className='lg:block hidden'>
            <option value="">Randhir kumar</option>
          </select>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout