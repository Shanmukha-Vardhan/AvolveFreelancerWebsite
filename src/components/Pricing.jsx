import React from 'react';

const Pricing = () => {
    return (
        <section className="pricing">
            <div className="pricing-card">
                <h3>The Short</h3>
                <div className="price">$50</div>
                <p className="description">Reels / TikToks</p>
                <ul className="features">
                    <li>Vertical Format</li>
                    <li>Captions & Hooks</li>
                    <li>Trending Audio</li>
                </ul>
            </div>

            <div className="pricing-card gold-card">
                <h3>The Long</h3>
                <div className="price">$150</div>
                <p className="description">YouTube Vlogs</p>
                <ul className="features">
                    <li>Up to 15 mins</li>
                    <li>Storytelling Cut</li>
                    <li>Sound Design</li>
                </ul>
            </div>

            <div className="pricing-card">
                <h3>The Doc</h3>
                <div className="price">$500+</div>
                <p className="description">Documentary</p>
                <ul className="features">
                    <li>Cinematic Grading</li>
                    <li>Narrative Arc</li>
                    <li>Custom Motion Graphics</li>
                </ul>
            </div>
        </section>
    );
};

export default Pricing;
