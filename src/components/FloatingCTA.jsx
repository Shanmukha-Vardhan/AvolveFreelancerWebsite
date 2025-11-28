import React, { useState } from 'react';

const FloatingCTA = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <a
            href="https://avolve-agency.vercel.app/#contact"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-cta"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-label="Contact Avolve Agency"
        >
            {isHovered ? "Make it yours" : "Built by Avolve"}
        </a>
    );
};

export default FloatingCTA;
