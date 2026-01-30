import React from 'react';
import './Navbar.scss';

const Navbar = () => {
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar__container">
                <a href="#" className="navbar__logo" onClick={(e) => handleNavClick(e, 'about')}>
                    <span className="navbar__accent">{'{'}</span>dev-mubashar<span className="navbar__accent">{'}'}</span>
                </a>
                <ul className="navbar__links">
                    <li><a href="#about" className="navbar__link" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
                    <li><a href="#projects" className="navbar__link" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a></li>
                    <li><a href="#experience" className="navbar__link" onClick={(e) => handleNavClick(e, 'experience')}>Experience</a></li>
                    <li><a href="#skills" className="navbar__link" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;

