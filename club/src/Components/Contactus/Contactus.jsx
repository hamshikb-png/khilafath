import React from 'react';
import './Contactus.css';
import { IoLocation } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
const Contactus = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
      

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-contact">
          <h3>Contact Info</h3>
          <a href="https://share.google/AeVxu0YuHXd3H8EyS"><IoLocation /></a>
          <a href="https://www.instagram.com/khilafath_club_vylathur?igsh=MXZtcWV3ODZ1OXlnbw=="><FaInstagram /></a>
          <a href="https://l.instagram.com/?u=https%3A%2F%2Fwww.facebook.com%2Fkhilafathclubvylathur%2F&e=AT1UUgXbVIJRqibygdl8yqg8ZhVJdsiGIH4ziTWEbb_37LhGk7RsKk94epgGOhOoMM4tkhIc8f1veM-Ybs8nW3CUTX9J1nIX"><FaFacebook /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MyWebsite | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Contactus;
