import React, { useState, useRef } from 'react';

const BeforeAfter = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
            const percentage = (x / rect.width) * 100;
            setSliderPosition(percentage);
        }
    };

    const handleTouchMove = (e) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
            const percentage = (x / rect.width) * 100;
            setSliderPosition(percentage);
        }
    };

    return (
        <section className="before-after">
            <h2 className="section-title">Color Grading Magic</h2>
            <div
                className="comparison-container"
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
            >
                <div className="image-wrapper raw">
                    <img
                        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop"
                        alt="Raw Footage"
                    />
                    <span className="label">RAW / LOG</span>
                </div>
                <div
                    className="image-wrapper graded"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop"
                        alt="Color Graded"
                    />
                    <span className="label">GRADED</span>
                </div>
                <div
                    className="slider-handle"
                    style={{ left: `${sliderPosition}%` }}
                >
                    <div className="slider-line"></div>
                    <div className="slider-button">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M15 18l-6-6 6-6" />
                            <path d="M9 18l6-6-6-6" transform="rotate(180 12 12) translate(6 0)" />
                        </svg>
                    </div>
                </div>
            </div>
            <p className="subtext" style={{ marginTop: '20px', fontSize: '0.9rem' }}>
                Drag to see the difference
            </p>
        </section>
    );
};

export default BeforeAfter;
