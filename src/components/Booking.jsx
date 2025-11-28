import React from 'react';

const Booking = () => {
    const handleBooking = (e) => {
        e.preventDefault();
        if (window.Calendly) {
            window.Calendly.initPopupWidget({ url: 'https://calendly.com/' });
        } else {
            console.error("Calendly widget script not loaded");
        }
    };

    return (
        <section className="booking">
            <button className="book-btn" onClick={handleBooking}>
                Book Discovery Call
            </button>
        </section>
    );
};

export default Booking;
