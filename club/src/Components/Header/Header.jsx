import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <div className='header'>
      <div className='header-contents'>
    <Link to="/gallery">
    <button>Explore</button>
    </Link>
    </div>
    </div>
  )
}

export default Header
