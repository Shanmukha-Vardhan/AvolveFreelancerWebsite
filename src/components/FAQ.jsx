import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './Reveal';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item" onClick={() => setIsOpen(!isOpen)}>
            <div className="faq-question">
                <h3>{question}</h3>
                <span className={`arrow ${isOpen ? 'open' : ''}`}>+</span>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="faq-answer"
                    >
                        <p>{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        {
            question: "How do I send my footage?",
            answer: "We use Frame.io for seamless, high-speed file transfers. You'll get a private link to upload your raw files directly."
        },
        {
            question: "What is your typical turnaround time?",
            answer: "For 'The Short' package, 24-48 hours. For longer form content, typically 3-5 business days depending on complexity."
        },
        {
            question: "Do you include revisions?",
            answer: "Yes. All packages include 2 rounds of revisions. We want to make sure the cut is perfect for your vision."
        },
        {
            question: "Can you edit 4K/8K footage?",
            answer: "Absolutely. Our workflow is optimized for high-resolution RED, ARRI, and Sony footage."
        }
    ];

    return (
        <section className="faq">
            <Reveal width="100%">
                <h2 className="section-title">Common Questions</h2>
            </Reveal>
            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <Reveal key={index} width="100%">
                        <FAQItem question={faq.question} answer={faq.answer} />
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
