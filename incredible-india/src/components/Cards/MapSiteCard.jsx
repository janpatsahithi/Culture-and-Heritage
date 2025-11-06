// src/components/Cards/MapSIteCard.jsx
import React from 'react';

const MapSiteCard = ({ site, onSelect }) => {
    return (
        <div 
            className="tour-card" 
            style={{ 
                padding: '15px', 
                marginBottom: '15px', 
                cursor: 'pointer',
                boxShadow: '0 2px 5px rgba(0, 0, 0, 0.08)'
            }}
            onClick={() => onSelect(site)}
        >
            <h3 style={{ margin: 0, color: 'var(--color-secondary)', fontSize: '1.2em' }}>
                {site.name}
            </h3>
            <p style={{ margin: '5px 0 0', fontSize: '0.9em' }}>
                📍 {site.city} | {site.category}
            </p>
            {site.distance && (
                <p style={{ margin: '5px 0 0', fontWeight: 'bold' }}>
                    {site.distance} away
                </p>
            )}
        </div>
    );
};

export default MapSiteCard;