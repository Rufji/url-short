"use client"
import React from 'react'
import { useState } from 'react'

const Nav = ({handleClick, isOpen}) => {
  
  return (
    <nav className="w-1/1 relative flex   items-center justify-center px-4 ">
      {/* logo, menu and profile*/}
      <div className="flex items-center p-4  justify-between container ">
        {/* logo and menu */}
        <div className="flex items-center  gap-16 justify-between  ">
          <div className="img items-center ">
            <img src="/images/logo.svg" alt="" />
          </div>
          
          
          <div className="menu text-sm text-gray-500 hidden items-center justify-between gap-4 space-x-6 md:flex ">
            <span>features</span>
            <span>Pricing</span>
            <span>Resources</span>
          </div>
        </div>
        
        <div className=" text-gray-500 hidden  gap-4 text-sm md:flex items-center justify-between py-4">
          <a href="">Login</a>
          <div className="cart-img relative">
            <button className="relative bg-cyan-400 rounded-2xl px-4 py-2 text-white text-sm" >
              Sign up 
            </button>
          </div>
        </div>

        
        {/*  Hamburger Icon */}
            <button
              onClick={handleClick}
              id="menu-btn"
              className={`block hamburger md:hidden focus:outline-none ${isOpen ? "open" : ""}`}
            >
              <span className="hamburger-top"></span>
              <span className="hamburger-middle"></span>
              <span className="hamburger-bottom"></span>
            </button>
      </div>
    </nav>
  )
}

export default Nav
