import React from 'react';

const Process = () => {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description: "We align on your vision, style, and pacing. No guesswork."
        },
        {
            number: "02",
            title: "The Rough Cut",
            description: "Assembly of the narrative arc. You get the story first."
        },
        {
            number: "03",
            title: "Polish & Grade",
            description: "Sound design, color grading, and motion graphics integration."
        },
        {
            number: "04",
            title: "Final Delivery",
            description: "Exported in all formats. Ready for upload."
        }
    ];

    return (
        <section className="process">
            <h2 className="section-title">The Process</h2>
            <div className="process-line"></div>
            {steps.map((step, index) => (
                <div key={index} className="process-step">
                    <div className="step-number">{step.number}</div>
                    <div className="step-content">
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Process;
