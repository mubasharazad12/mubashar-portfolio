import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import './ScrollToTop.scss';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isClicked, setIsClicked] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        setIsClicked(true);

        // Reset the clicked state after animation
        setTimeout(() => setIsClicked(false), 150);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <button
            className={`scroll-to-top ${isVisible ? 'scroll-to-top--visible' : ''} ${isClicked ? 'scroll-to-top--clicked' : ''}`}
            onClick={scrollToTop}
            aria-label="Scroll to top"
        >
            <FaArrowUp size={18} />
        </button>
    );
};

export default ScrollToTop;
