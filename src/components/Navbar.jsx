import React from 'react'


const Navbar = () => {
  return (
    <nav className='flex items-center justify-between py-4 px-6 bg-slate-500 text-white font-bold sticky top-0  z-50'>
      <div className="logo px-3">
       <img width={60} src="/logo1.png" className=''/>
      </div>
      <ul className='flex gap-5'>
        <li className=' hover:text-blue-400 hover:underline hover:scale-110'><a href="/">Home</a></li>
        <li className=' hover:text-blue-400 hover:underline hover:scale-110'><a href="https://www.instagram.com/dhanaji3286/" target='_blank'>About</a></li>
        <li className=' hover:text-blue-400 hover:underline hover:scale-110'><a href="https://www.linkedin.com/in/dhanaji-mane-301302349 " target='_blank'>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
