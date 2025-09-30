import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
             <img src={assets.logo} alt="" />
             <p>Our app brings your favorite meals right to your doorstep. Browse a variety of restaurants, customize your orders, track deliveries live, and enjoy fast, reliable service—all in just a few taps.</p>
             <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
             </div>
        </div>
         <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
             <h2>GET IN TOUCH</h2>
             <ul>
                <li>+1234567890</li>
                <li>contact@SpiceSwift.com</li>
             </ul>
        </div>
       
      </div>
      <hr />
      <p className="footer-copyright">copyright 2024 @ SpiceSwift.com -All rights Reserved.</p>
    </div>
  )
}

export default Footer
