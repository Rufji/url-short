import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black w-1/1 '>
      <div className='bg-blue-500 text-white'>
        <div className='flex flex-col h-40 w-[100%] items-center justify-center bg-indigo-950 '>
          <h1 className='text-3xl mb-4'>Boost your links today</h1>
          <button className='bg-cyan-400 px-6 py-2 rounded-3xl'>Get Started</button>
        </div>
      </div>
      <div className='flex flex-col  gap-8 items-center justify-center text-gray-400  text-sm p-8 md:items-start md:gap-16 md:flex-row'>
        <div className="img w-32 p-2 flex flex-col md:w-40 md:p-0 ">
          <img src="/images/logo.svg" alt="" />
        </div>
        <div className="features  flex items-center flex-col md:items-start">
          <h3 className='mb-4 text-white'>Features</h3>
          <span>Link Shortening</span>
          <span>Branded Links</span>
          <span>Analytics</span>
          <span></span>
        </div>

        <div className="resources  flex items-center flex-col md:items-start">
          <h3 className='mb-4 text-white'>Resources</h3>
          <span>Blog</span>
          <span>Developers</span>
          <span>Support</span>
          <span></span>
        </div>

        <div className="company  flex items-center flex-col md:items-start">
          <h3 className='mb-4 text-white'>Company</h3>
          <span>About</span>
          <span>Our Team</span>
          <span>Careers</span>
          <span>Contact</span>
        </div>

        <div className="socials flex flex-row gap-4">
          <span><img src="/images/icon-facebook.svg" alt="" /></span>
          <span><img src="/images/icon-twitter.svg" alt="" /></span>
          <span><img src="/images/icon-pinterest.svg" alt="" /></span>
          <span><img src="/images/icon-instagram.svg" alt="" /></span>
        </div>
      </div>
    </div>
  )
}

export default Footer
