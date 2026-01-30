import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './ProjectModal.scss';

const ProjectModal = ({ isOpen, onClose, project }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Disable body scroll when modal is open and reset image index
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setCurrentImageIndex(0);
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, project]);

    const nextImage = (e) => {
        e.stopPropagation();
        if (project?.images?.length) {
            setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
        }
    };

    const prevImage = (e) => {
        e.stopPropagation();
        if (project?.images?.length) {
            setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
        }
    };

    if (!project) return null;

    return ReactDOM.createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="modal-backdrop"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="modal"
                        >
                            <button onClick={onClose} className="modal__close">
                                <FaTimes />
                            </button>

                            {/* Image Carousel / Fallback */}
                            <div className="modal__media-wrapper">
                                {project.images && project.images.length > 0 ? (
                                    <div className="modal__carousel">
                                        <div className="modal__image-container">
                                            <img
                                                src={project.images[currentImageIndex]}
                                                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                                                className="modal__image"
                                            />
                                        </div>

                                        {project.images.length > 1 && (
                                            <>
                                                <button className="modal__nav-btn modal__nav-btn--prev" onClick={prevImage} aria-label="Previous image">
                                                    <FaChevronLeft />
                                                </button>
                                                <button className="modal__nav-btn modal__nav-btn--next" onClick={nextImage} aria-label="Next image">
                                                    <FaChevronRight />
                                                </button>

                                                <div className="modal__dots">
                                                    {project.images.map((_, idx) => (
                                                        <span
                                                            key={idx}
                                                            className={`modal__dot ${idx === currentImageIndex ? 'modal__dot--active' : ''}`}
                                                            onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                                                        />
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ) : (
                                    <div className="modal__image-placeholder">
                                        <span className="modal__emoji">📸</span>
                                    </div>
                                )}
                            </div>

                            <div className="modal__content">
                                <h3 className="modal__title">{project.title}</h3>
                                <p className="modal__description">{project.description}</p>

                                <div className="modal__section">
                                    <h4 className="modal__section-title">Tech Stack</h4>
                                    <ul className="modal__tech-list">
                                        {project.tech.map((tech, i) => (
                                            <li key={i} className="modal__tech-tag">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {project.link && (
                                    <div className="modal__link-section">
                                        <a href={project.link} target="_blank" rel="noreferrer" className="modal__link">
                                            <FaExternalLinkAlt size={12} /> View Project
                                        </a>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default ProjectModal;

