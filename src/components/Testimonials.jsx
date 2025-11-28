import React from 'react';
import { Reveal } from './Reveal';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            text: "The editing completely transformed our raw footage. It went from 'okay' to 'Netflix-ready' in 48 hours.",
            author: "Sarah Jenkins",
            role: "Creative Director, Vogue"
        },
        {
            id: 2,
            text: "Fast, precise, and incredibly stylish. They understand the rhythm of modern social content better than anyone.",
            author: "Marcus Chen",
            role: "YouTuber (2M+ Subs)"
        }
    ];

    return (
        <section className="testimonials">
            <Reveal width="100%">
                <h2 className="section-title">What They Say</h2>
            </Reveal>
            <div className="testimonials-grid">
                {reviews.map((review) => (
                    <Reveal key={review.id}>
                        <div className="testimonial-card">
                            <div className="quote-icon">"</div>
                            <p className="review-text">{review.text}</p>
                            <div className="review-author">
                                <h4>{review.author}</h4>
                                <span>{review.role}</span>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
