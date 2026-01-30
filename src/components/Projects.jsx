import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import ProjectModal from './ProjectModal';
import { projects } from '../data/projects';
import './Projects.scss';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="projects">
            <div className="projects__header">
                <h2 className="projects__title">Projects</h2>
            </div>
            <div>
                <ul className="projects__list">
                    {projects.map((project, index) => (
                        <li key={index} className="projects__item">
                            <div className="projects__card" onClick={() => setSelectedProject(project)}>
                                <div className="projects__bg"></div>

                                <div className="projects__content">
                                    <h3>
                                        <span className="projects__project-title">
                                            <span>{project.title}</span>
                                        </span>
                                    </h3>
                                    <p className="projects__description">{project.description}</p>
                                    <ul className="projects__tech-list" aria-label="Technologies used">
                                        {project.tech.map((tech, i) => (
                                            <li key={i} className="projects__tech-item">
                                                <div className="projects__tech-tag">{tech}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="projects__thumbnail">
                                    <div className="projects__thumbnail-box">
                                        <project.thumbnail className="projects__thumbnail-icon" />
                                    </div>
                                </div>

                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="projects__archive-link">
                <Link to="/archive" className="projects__archive-btn" aria-label="View Full Project Archive">
                    <span className="projects__archive-text">View Full Project Archive</span>
                    <FaArrowRight className="projects__archive-icon" />
                </Link>
            </div>

            <ProjectModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
        </section>
    );
};

export default Projects;
