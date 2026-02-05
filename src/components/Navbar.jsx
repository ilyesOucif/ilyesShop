import React from 'react'   
import loog from "../assets/logo.png"
import { Link ,NavLink } from 'react-router-dom'
import { User } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { MenuIcon } from 'lucide-react';
import { X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <nav className='relative bg-white'>
   <div className="container flex w-full justify-between items-center px-4 py-2 mx-auto">


        <Link to="/"> <div className='flex items-center font-bold lg:text-xl  '>
            <img src={loog} className="h-8 w-8 rounded-sm mr-1 " alt="Logo" />
           <span className=''>Ilyes Shop</span></div></Link> 
        <ul className="justify-between w-[300px] hidden md:flex">
  <li>
    <NavLink
      to="/"
      className={({ isActive }) =>
        `transition-all duration-200 ${
          isActive ? "text-primary font-bold" : "hover:text-primary"
        }`
      }
    >
      Home
    </NavLink>
  </li>
  <li>
    <NavLink
      to="/shop"
      className={({ isActive }) =>
        `transition-all duration-200 ${
          isActive ? "text-primary font-bold" : "hover:text-primary"
        }`
      }
    >
      Shop
    </NavLink>
  </li>
  <li>
    <NavLink
      to="/checkout"
      className={({ isActive }) =>
        `transition-all duration-200 ${
          isActive ? "text-primary font-bold" : "hover:text-primary"
        }`
      }
    >
      Checkout
    </NavLink>
  </li>
  <li>
    <NavLink
      to="/contact"
      className={({ isActive }) =>
        `transition-all duration-200 ${
          isActive ? "text-primary font-bold" : "hover:text-primary"
        }`
      }
    >
      Contact
    </NavLink>
  </li>
</ul>

        <div><input className='bg-gray-100 outline-0 hidden md:block px-4 py-1 rounded-lg' type="text" placeholder="Search..." /></div>
<div className='flex'>
  <Link> <User className="fill-current mr-4 md:mr-8  w-5 h-5 md:w-6 md:h-6" /></Link>
 <Link to="/cart"><ShoppingCart  className="fill-current mr-4 md:mr-0 w-5 h-5 md:w-6 md:h-6" /></Link>
 
 {isOpen ?  <MenuIcon className="cursor-pointer fill-current w-5 h-5 md:hidden" onClick={toggleMenu}/>
 : <X className="cursor-pointer fill-current w-5 h-5 md:hidden" onClick={toggleMenu}/>}
  </div>
  {!isOpen && (
    <ul onClick={toggleMenu} className="z-20 fixed mt-12 inset-0 flex flex-col items-center justify-start pt-24 backdrop-blur-lg bg-white/30 gap-6 md:hidden">
      <li className='py-2 active:bg-primary-light w-full text-center '><Link to="/">Home</Link></li>
      <li className='py-2 active:bg-primary-light w-full text-center'><Link to="/shop">Shop</Link></li>
      <li className='py-2 active:bg-primary-light w-full text-center'><Link to="/Checkout">Checkout</Link></li>
      <li className='py-2 active:bg-primary-light w-full text-center'><Link to="/Contact">Contact</Link></li>
    </ul>
  )}


   </div>
    </nav> 
  )
}

export default Navbar