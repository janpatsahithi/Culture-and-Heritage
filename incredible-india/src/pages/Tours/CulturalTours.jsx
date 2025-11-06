// src/pages/Tours/CulturalTours.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TourCard from '../../components/Cards/TourCard';

// --- Improved Mock Data ---
const mockTours = [
  { id: 1, name: 'Taj Mahal & Agra Fort', region: 'North', category: 'Historical', rating: 4.8 },
  { id: 2, name: 'Kerala Backwaters Cruise', region: 'South', category: 'Natural', rating: 4.9 },
  { id: 3, name: 'Varanasi Ghats & Ganga Aarti', region: 'East', category: 'Spiritual', rating: 4.7 },
  { id: 4, name: 'Himalayan Temple Trek', region: 'North', category: 'Spiritual', rating: 4.5 },
  { id: 5, name: 'Hampi Ruins Exploration', region: 'South', category: 'Historical', rating: 4.6 },
  { id: 6, name: 'Rajasthan Desert Safari', region: 'West', category: 'Natural', rating: 4.4 },
];

const CulturalTours = () => {
  const [tours, setTours] = useState([]);
  const [filter, setFilter] = useState({ region: 'All', category: 'All' });
  const [loading, setLoading] = useState(true);

  // --- 1. Data Fetching Simulation ---
  useEffect(() => {
    // In production, replace this with axios.get('/api/tours')
    setTimeout(() => {
      setTours(mockTours);
      setLoading(false);
    }, 800);
  }, []);

  // --- 2. Filtering Logic ---
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter(prev => ({ ...prev, [name]: value }));
  };

  const filteredTours = tours.filter(tour => {
    const regionMatch = filter.region === 'All' || tour.region === filter.region;
    const categoryMatch = filter.category === 'All' || tour.category === filter.category;
    return regionMatch && categoryMatch;
  });

  // --- 3. Render Skeleton Loader during loading ---
  const renderContent = () => {
    if (loading) {
      // Use the appealing skeleton loader style
      return (
        <div className="tour-grid">
          {[1, 2, 3].map(i => (
            <div key={i} className="tour-card">
              <div className="skeleton-loader" style={{ height: '220px' }}></div>
              <div className="tour-card-content">
                <div className="skeleton-loader" style={{ height: '20px', width: '70%', marginBottom: '10px' }}></div>
                <div className="skeleton-loader" style={{ height: '15px', width: '50%' }}></div>
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (filteredTours.length === 0) {
      return <p style={{ textAlign: 'center', marginTop: '40px' }}>No tours found matching your criteria. Try broadening your search!</p>;
    }
    return (
      <div className="tour-grid">
        {filteredTours.map(tour => (
          // TourCard now uses the rating for visual appeal
          <TourCard key={tour.id} tour={tour} /> 
        ))}
      </div>
    );
  };

  return (
    <div className="tours-container">
      <h2>Cultural Exploration Tours</h2>
      <p style={{marginBottom: 'var(--space-lg)'}}>Discover ancient history, majestic monuments, and hidden gems across India.</p>

      {/* Filter Bar (Now visually cleaner) */}
      <div className="tours-filter-bar">
        <select name="region" onChange={handleFilterChange} className="tours-select">
          <option value="All">All Regions</option>
          <option value="North">North India</option>
          <option value="South">South India</option>
          <option value="East">East India</option>
          <option value="West">West India</option>
        </select>
        <select name="category" onChange={handleFilterChange} className="tours-select">
          <option value="All">All Categories</option>
          <option value="Historical">Historical</option>
          <option value="Spiritual">Spiritual</option>
          <option value="Natural">Natural</option>
        </select>
        <button className="btn-primary" style={{ marginTop: 0, padding: '10px 20px', borderRadius: '6px' }}>
            Book Virtual Tour VR
        </button>
      </div>

      {renderContent()}
    </div>
  );
};

export default CulturalTours;