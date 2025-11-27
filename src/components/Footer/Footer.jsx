import React from 'react'
import './Footer.css'
import { FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="footer-content">
    
            {/* LEFT - BRAND */}
            <div className="footer-section">
                <h3>Cryptomart</h3>
                <p>Your trusted platform for real-time crypto prices and market insights.</p>
            </div>
    
            {/* MIDDLE - QUICK LINKS */}
            <div className="footer-section">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#pricing">Pricing</a>
                <a href="#blog">Blog</a>
            </div>
    
            {/* RIGHT - SOCIAL & CONTACT */}
            <div className="footer-section">
                <h4>Connect</h4>
                <div className="social-icons">
                <FaTwitter />
                <FaInstagram />
                <FaGithub />
                </div>
                <p className="email">jcodestudio@cryptomart.com</p>
            </div>
    
            </div>

            <p className="copyright">
            © 2025 Cryptomart — All Rights Reserved.
            </p>
        </footer>
    )
}

export default Footer
