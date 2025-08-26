import React from 'react'
import Card from './Card'
const Main = ({isOpen}) => {
  
  return (
      <div className='w-1/1'>
        <div className={`bg-indigo-950  absolute shadow-lg  items-center  p-4 justify-center flex-col w-[80%] h-[50%] left-1/2 transform rounded-lg -translate-x-1/2 z-1000000 md:hidden ${!isOpen ? "flex" : "hidden"}`}>
          <div className="flex flex-col gap-2 items-center mb-4 text-white">
            <div>features</div>
            <div>Pricing</div>
            <div>Resources</div>
          </div>
          <hr className='w-1/1' />
          <div className="flex flex-col  w-1/1  text-white gap-4 text-sm md:flex items-center justify-center py-4">
            <a href="">Login</a>
            <div className="cart-img relative  w-1/1">
              <button className=" w-1/1 relative bg-cyan-400 rounded-2xl px-4 py-2 text-white text-sm" >
                Sign up 
              </button>
            </div>
          </div>
        </div>
        <div className='working bg-white p-16 relative flex flex-col-reverse items-center justify-around md:flex-row'>
          
            <div className='  p-2 text-center scale-100 md:w-lg md:text-start lg:scale-115'>
              <h1 className='font-extrabold text-3xl mb-4 md:text-4xl lg:text-6xl '>More than just  shorter links</h1>
              <p className='text-gray-400 text-sm   mb-6 '>Build your brands recognition and get detailed  insights on how your links are performing</p>
              <button className='bg-cyan-500 text-white h-10 px-8 text-center mb-8 rounded-3xl'>Get Started</button>
            </div>
            <div className=''><img className='' src="./images/illustration-working.svg" alt="" /></div>
          
          <div className='absolute w-[320px] top-1/1  p-4 z-100000  -translate-y-1/2 bg-indigo-950 rounded-md md:w-1/2 md:block'>
            <div className="flex items-center justify-center flex-col gap-4 md:flex-row">
              <input className='bg-white h-10 w-[300px]  rounded-lg p-2 md:w-3/4' type="text" placeholder='Shorten a link here...' />
              <button className='bg-cyan-500 text-white w-[300px] h-10 lg:w-1/6 md:w-1/4 p-2 rounded-lg'>Shorten it</button>
            </div>
          </div>
        </div>
        <Card/>
      </div>
  )
}

export default Main
