import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="footer-logo">CUT & FRAME</div>
            <div className="footer-links">
                <a href="#">Work</a>
                <a href="#">Services</a>
                <a href="#">About</a>
                <a href="mailto:contact.avolve@gmail.com">Contact</a>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
                © {new Date().getFullYear()} Cut & Frame. All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;
