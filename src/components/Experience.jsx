import React from 'react';
import { experiences } from '../data/experience';
import './Experience.scss';

const Experience = () => {

    return (
        <section id="experience" className="experience">
            <div className="experience__header">
                <h2 className="experience__title">Experience</h2>
            </div>
            <div>
                <ol className="experience__list">
                    {experiences.map((exp, index) => (
                        <li key={index} className="experience__item">
                            <div className="experience__card">
                                <div className="experience__bg"></div>
                                <header className="experience__period" aria-label={exp.period}>
                                    {exp.period}
                                </header>
                                <div className="experience__content">
                                    <h3 className="experience__role-title">
                                        <div>
                                            <a className="experience__role-link" href="#" aria-label={exp.role}>
                                                <span>{exp.role} · <span>{exp.company}</span></span>
                                            </a>
                                        </div>
                                    </h3>
                                    <p className="experience__description">
                                        {exp.description}
                                    </p>
                                    <ul className="experience__skills" aria-label="Technologies used">
                                        {exp.skills.map((skill, i) => (
                                            <li key={i} className="experience__skill">
                                                <div className="experience__skill-tag">
                                                    {skill}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Experience;
