// src/components/Cards/WorkshopCard.jsx
import React from 'react';

const WorkshopCard = ({ workshop, onRegisterToggle }) => {
    return (
        <div className="workshop-card">
            <div className="workshop-header">
                <h3>{workshop.title}</h3>
                <div className="workshop-meta">
                    <span style={{color: workshop.type === 'Online' ? 'green' : 'var(--color-secondary)'}}>
                        📅 {workshop.date} | {workshop.type}
                    </span>
                    <span>📍 {workshop.location || 'Global'}</span>
                </div>
            </div>
            <div className="workshop-content">
                <p style={{color: 'var(--color-text-light)'}}>{workshop.description}</p>
                <div className="workshop-tags">
                    {workshop.tags.map((tag, index) => (
                        <span key={index} className="info-badge" style={{marginRight: '5px', borderColor: 'var(--color-accent)'}}>{tag}</span>
                    ))}
                </div>
                <button 
                    className="workshop-register-btn btn-primary"
                    onClick={() => onRegisterToggle(workshop.id)}
                    style={{
                        backgroundColor: workshop.isRegistered ? 'var(--color-accent)' : 'var(--color-primary-text)',
                        color: 'white',
                        boxShadow: 'none',
                        padding: '12px',
                        borderRadius: '6px',
                        marginTop: 'var(--space-md)'
                    }}
                >
                    {workshop.isRegistered ? '✅ Registered (View Details)' : 'Enroll Now'}
                </button>
            </div>
        </div>
    );
};

export default WorkshopCard;