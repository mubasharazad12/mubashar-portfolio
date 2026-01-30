import React from 'react';
import { FaGithub, FaLinkedin, FaFileDownload, FaArrowDown, FaEnvelope } from 'react-icons/fa';
import { aboutData } from '../data/about';
import './Hero.scss';

const TypewriterText = ({ text, className = "", delay = 0 }) => {
    const [displayText, setDisplayText] = React.useState('');
    const [started, setStarted] = React.useState(false);

    React.useEffect(() => {
        const startTimer = setTimeout(() => {
            setStarted(true);
        }, delay);

        return () => clearTimeout(startTimer);
    }, [delay]);

    React.useEffect(() => {
        if (!started) return;

        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayText(prev => text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 50);

        return () => clearInterval(timer);
    }, [started, text]);

    return (
        <div className={`hero__typing-wrapper ${className}`}>
            <pre className="hero__typing-text">
                {displayText}
                <span className="hero__cursor"></span>
            </pre>
        </div>
    );
};

const Hero = () => {
    return (
        <section id="about" className="hero">
            {/* Gradient Arc Decoration */}
            <div className="hero__arc">
                <svg viewBox="0 0 1200 600" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="arcGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
                            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path d="M0,600 Q400,100 1200,400" fill="none" stroke="url(#arcGradient)" strokeWidth="3" />
                </svg>
            </div>

            {/* Content Grid */}
            <div className="hero__content">
                {/* Background Typing Text - Left (Bio) */}
                <TypewriterText text={aboutData.bioText} className="hero__typing-wrapper--left" />

                {/* Background Typing Text - Right (Code) */}
                <TypewriterText text={aboutData.codeSnippet} className="hero__typing-wrapper--right" delay={1500} />

                <div className="hero__grid">

                    {/* Left Side: Intro */}
                    <div className="hero__intro">
                        <p className="hero__greeting">{aboutData.greeting}</p>
                        <h1 className="hero__title">
                            I'm <span className="hero__name">{aboutData.name}</span>
                        </h1>
                        <p className="hero__subtitle">
                            {aboutData.subtitle}
                        </p>

                        <div className="hero__actions">
                            <a href={aboutData.cvFile} download="Mubashar Azad CV.pdf" className="hero__cv-btn">
                                Download CV
                                <FaFileDownload className="icon" />
                            </a>

                            <a
                                href="#experience"
                                className="hero__projects-btn"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Details?
                                <FaArrowDown className="icon" />
                            </a>

                            <div className="hero__social-group">
                                <a href={aboutData.socialLinks.github} target="_blank" rel="noreferrer" className="hero__social-link" aria-label="GitHub">
                                    <FaGithub size={18} />
                                </a>
                                <a href={aboutData.socialLinks.email} className="hero__social-link" aria-label="Email">
                                    <FaEnvelope size={16} />
                                </a>
                                <a href={aboutData.socialLinks.linkedin} target="_blank" rel="noreferrer" className="hero__social-link" aria-label="LinkedIn">
                                    <FaLinkedin size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Profile Image */}
                    <div className="hero__profile">
                        <div className="hero__image-wrapper">
                            <div className="hero__glow"></div>
                            <img src={aboutData.profileImage} alt={aboutData.name} className="hero__image" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
