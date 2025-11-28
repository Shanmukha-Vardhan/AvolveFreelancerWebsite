import React from 'react';

const Portfolio = () => {
    const projects = [
        {
            id: 1,
            title: "Neon Nights",
            category: "Music Video",
            image: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "The Artisan",
            category: "Documentary",
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Velocity",
            category: "Commercial",
            image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: 4,
            title: "Ethereal",
            category: "Fashion Film",
            image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    return (
        <section className="portfolio">
            <h2 className="section-title">Selected Works</h2>
            <div className="portfolio-grid">
                {projects.map((project) => (
                    <div key={project.id} className="portfolio-item">
                        <img src={project.image} alt={project.title} className="portfolio-img" />
                        <div className="portfolio-overlay">
                            <h3 className="portfolio-title">{project.title}</h3>
                            <p className="subtext" style={{ fontSize: '0.9rem' }}>{project.category}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
