import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa';
import { archiveProjects as projects } from '../data/projects';
import './ProjectArchive.scss';

const ProjectArchive = () => {

    return (
        <div className="archive">
            <div className="archive__container">
                <Link to="/" className="archive__back-link">
                    <FaArrowLeft className="archive__back-icon" /> Back to Home
                </Link>

                <h1 className="archive__title">All Projects</h1>

                <div className="archive__table-wrapper">
                    <table className="archive__table">
                        <thead className="archive__thead">
                            <tr>
                                <th className="archive__th">Year</th>
                                <th className="archive__th">Project</th>
                                <th className="archive__th archive__th--hidden-lg">Made at</th>
                                <th className="archive__th archive__th--hidden-lg">Built with</th>
                                <th className="archive__th archive__th--hidden-sm">Link</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project, index) => (
                                <tr key={index} className="archive__row">
                                    <td className="archive__td archive__td--year">
                                        {project.year}
                                    </td>
                                    <td className="archive__td archive__td--project">
                                        <span className="archive__mobile-made-at">{project.madeAt}</span>
                                        {project.project}
                                    </td>
                                    <td className="archive__td archive__td--hidden-lg archive__made-at">
                                        {project.madeAt}
                                    </td>
                                    <td className="archive__td archive__td--hidden-lg">
                                        <ul className="archive__tech-list">
                                            {project.builtWith.map((item, i) => (
                                                <li key={i} className="archive__tech-item">
                                                    <div className="archive__tech-tag">{item}</div>
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                    <td className="archive__td archive__td--hidden-sm">
                                        <a href={project.link} className="archive__link" target="_blank" rel="noreferrer" aria-label={project.project}>
                                            <span>View <span><FaExternalLinkAlt className="archive__link-icon" /></span></span>
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default ProjectArchive;
