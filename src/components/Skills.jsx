import React from 'react';
import { skillCategories } from '../data/skills';
import './Skills.scss';

const Skills = () => {

    return (
        <section id="skills" className="skills">
            <div className="skills__header">
                <h2 className="skills__title">Skills</h2>
            </div>

            <div className="skills__grid">
                {skillCategories.map((category, index) => (
                    <div key={index} className="skills__category">
                        <h3 className="skills__category-title">{category.title}</h3>
                        <div className="skills__cards">
                            {category.skills.map((skill, i) => (
                                <div key={i} className="skills__card">
                                    <skill.icon className="skills__icon" />
                                    <span className="skills__name">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;

