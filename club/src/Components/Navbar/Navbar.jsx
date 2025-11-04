import React from 'react';
import './Navbar.css';
import logo from '../../assets/images/logo2.jpg';
import search from '../../assets/images/search.png';

import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={logo} alt="Logo" />

      <ul className="image">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="contactus">Contact Us</Link></li>
      </ul>

      <div className="navbar-right">
        <img src={search} alt="Search" />


        <Link to="/login">
          <button>Login</button>
        </Link>

      </div>
    </div>
  );
};

export default Navbar;
