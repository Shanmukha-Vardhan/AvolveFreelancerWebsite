import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

const StatItem = ({ value, label }) => {
    return (
        <div className="stat-item">
            <motion.div
                className="stat-value"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                {value}
            </motion.div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { value: "500+", label: "Videos Edited" },
        { value: "10M+", label: "Views Generated" },
        { value: "48h", label: "Avg Turnaround" },
        { value: "100%", label: "Client Satisfaction" }
    ];

    return (
        <section className="stats">
            <Reveal width="100%">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <StatItem key={index} value={stat.value} label={stat.label} />
                    ))}
                </div>
            </Reveal>
        </section>
    );
};

export default Stats;
