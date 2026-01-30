import React, { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Experience from './Experience';
import Projects from './Projects';
import Skills from './Skills';
import ScrollToTop from './ScrollToTop';
import './Layout.scss';

const Layout = () => {
    const sectionsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    // Toggle animation - re-trigger every time section enters viewport
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-visible');
                    } else {
                        entry.target.classList.remove('animate-visible');
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -80px 0px'
            }
        );

        sectionsRef.current.forEach((section) => {
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="layout">
            {/* Navbar */}
            <Navbar />

            {/* Hero Section - Always visible, no animation delay */}
            <Hero />

            {/* Main Content Sections */}
            <main className="main-content">
                <div ref={(el) => (sectionsRef.current[0] = el)} className="animate-on-scroll">
                    <Experience />
                </div>
                <div ref={(el) => (sectionsRef.current[1] = el)} className="animate-on-scroll animate-delay-1">
                    <Projects />
                </div>
                <div ref={(el) => (sectionsRef.current[2] = el)} className="animate-on-scroll animate-delay-2">
                    <Skills />
                </div>

                <footer className="footer">
                    <p>
                        Portfolio Website Built with <a href="https://react.dev/" className="footer__link" target="_blank" rel="noreferrer">React</a> and <a href="https://sass-lang.com/" className="footer__link" target="_blank" rel="noreferrer">SCSS</a> by <a href="mailto:mubasharazad33@gmail.com" className="footer__link" target="_blank" rel="noreferrer">Mubashar</a>.
                    </p>
                </footer>
            </main>

            {/* Scroll to Top Button */}
            <ScrollToTop />
        </div>
    );
};

export default Layout;
