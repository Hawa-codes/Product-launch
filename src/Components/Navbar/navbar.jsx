import { Link } from 'react-scroll'
import React from 'react'
import logo from '../../assets/Area.png'
import './navbar.css'
import img from '../../assets/↗.png'

const Navbar = () => {
  return (
    <nav className='navbar'>
      <img src={logo} alt="logo" className="logo" />
      <div className="desktopMenu">
        <Link className='desktopMenuListItem'>Benefits</Link>
        <Link className='desktopMenuListItem'>Specifications</Link>
        <Link className='desktopMenuListItem'>How-to</Link>
        <Link className='desktopMenuListItem'>Contact Us</Link>
      </div>
      <button className='desktopMenuBtn'>
        Learn More <img src={img} alt="img" className='desktopMenuImg' />
      </button>
    </nav>
  )
}

export default Navbar
