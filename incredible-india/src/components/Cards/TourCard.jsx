// src/components/Cards/TourCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const TourCard = ({ tour }) => {
  return (
    <div className="tour-card">
      <img 
        src={`https://picsum.photos/300/220?random=${tour.id}`} 
        alt={tour.name} 
        className="tour-card-image" 
      />
      <div className="tour-card-content">
        <Link to={`/tours/${tour.id}`}>
            <h3>{tour.name}</h3>
        </Link>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-sm)'}}>
            <p className="tour-card-category">{tour.category}</p>
            <p className="tour-card-meta">
                ⭐️ **{tour.rating}** ({tour.region})
            </p>
        </div>
        
      </div>
    </div>
  );
};

export default TourCard;