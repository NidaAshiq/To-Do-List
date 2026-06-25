import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-sky-900 p-2 text-white text-lg'>
      <div className="logo">
        <span className='font-bold'>iTask</span>
      </div>
      <div className='font-bold'>
        <h2>Your Tasks Are Here</h2>
      </div>
    </nav>
  )
}

export default Navbar
