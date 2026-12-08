import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-violet-900 text-white py-2'>
      <div className='logo'>
        <span className="f py-2 hover:font-boldnt-bold text-xl mx-9">eTask</span>
      </div>
      <ul className='flex gap-8 mx-9'>
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
