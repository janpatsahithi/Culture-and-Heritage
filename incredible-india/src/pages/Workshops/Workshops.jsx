// src/pages/Workshops/Workshops.jsx
import React, { useState, useEffect } from 'react';
import WorkshopCard from '../../components/Cards/WorkshopCard';

// --- Improved Mock Data ---
const initialWorkshops = [
    { id: 101, title: 'Kathak Dance Fundamentals', description: 'Learn basic footwork and mudras.', date: 'Dec 10', type: 'Online', tags: ['Dance', 'Beginner'], isRegistered: false },
    { id: 102, title: 'Madhubani Art Masterclass', description: 'Traditional Mithila folk art techniques.', date: 'Nov 25', type: 'Offline', location: 'Mumbai', tags: ['Art', 'Folk'], isRegistered: true },
    { id: 103, title: 'Carnatic Music Rhythms', description: 'Exploring complex talas in South Indian music.', date: 'Jan 05', type: 'Online', tags: ['Music', 'Advanced'], isRegistered: false },
    { id: 104, title: 'Jaipur Block Printing', description: 'Hands-on textile design workshop.', date: 'Dec 01', type: 'Offline', location: 'Jaipur', tags: ['Crafts', 'Textile'], isRegistered: false },
];

const Workshops = () => {
    const [workshops, setWorkshops] = useState([]);
    const [filterType, setFilterType] = useState('All');
    const [loading, setLoading] = useState(true);

    // Load data and simulate registration toggle
    useEffect(() => {
        setTimeout(() => {
            setWorkshops(initialWorkshops);
            setLoading(false);
        }, 800);
    }, []);

    const handleRegisterToggle = (id) => {
        setWorkshops(workshops.map(w => 
            w.id === id ? { ...w, isRegistered: !w.isRegistered } : w
        ));
    };

    const filteredWorkshops = workshops.filter(w => 
        filterType === 'All' || w.type === filterType
    );

    return (
        <div className="workshops-container">
            <h2>🎨 Cultural Workshops & Learning Hub</h2>
            <p style={{marginBottom: 'var(--space-lg)'}}>Enroll in sessions taught by local artisans and cultural experts.</p>
            
            {/* Filter Buttons */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                <button 
                    className="btn-primary" 
                    onClick={() => setFilterType('All')}
                    style={{ backgroundColor: filterType === 'All' ? 'var(--color-secondary)' : 'white', color: filterType === 'All' ? 'white' : 'var(--color-primary-text)', marginTop: 0, boxShadow: 'none' }}
                >
                    All Sessions
                </button>
                <button 
                    className="btn-primary" 
                    onClick={() => setFilterType('Online')}
                    style={{ backgroundColor: filterType === 'Online' ? 'var(--color-secondary)' : 'white', color: filterType === 'Online' ? 'white' : 'var(--color-primary-text)', marginTop: 0, boxShadow: 'none' }}
                >
                    Virtual (Online)
                </button>
                <button 
                    className="btn-primary" 
                    onClick={() => setFilterType('Offline')}
                    style={{ backgroundColor: filterType === 'Offline' ? 'var(--color-secondary)' : 'white', color: filterType === 'Offline' ? 'white' : 'var(--color-primary-text)', marginTop: 0, boxShadow: 'none' }}
                >
                    In-Person (Offline)
                </button>
                <button className="btn-primary" style={{ backgroundColor: 'var(--color-accent)', color: 'white', marginTop: 0 }}>
                    + Host a Workshop
                </button>
            </div>

            {loading ? (
                <div className="workshop-grid">
                    {[1, 2].map(i => <div key={i} className="skeleton-loader workshop-card" style={{height: '250px'}}></div>)}
                </div>
            ) : (
                <div className="workshop-grid">
                    {filteredWorkshops.map(workshop => (
                        <WorkshopCard 
                            key={workshop.id} 
                            workshop={workshop} 
                            onRegisterToggle={handleRegisterToggle} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Workshops;