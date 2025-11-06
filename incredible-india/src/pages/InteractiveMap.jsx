// src/pages/InteractiveMap.jsx
import React, { useState, useEffect, useMemo } from 'react';
// IMPORTING LEAFLET COMPONENTS (No API Key needed!)
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// Note: Ensure you ran 'npm install leaflet react-leaflet' and added the leaflet.css import to global.css

import MapSiteCard from '../components/Cards/MapSiteCard';

// --- Configuration & Mock Data ---
const mockSites = [
    { id: 1, name: 'Red Fort', city: 'Delhi', category: 'Historical', distance: '1.2 km', lat: 28.6562, lng: 77.2410 },
    { id: 2, name: 'Lotus Temple', city: 'Delhi', category: 'Spiritual', distance: '5.5 km', lat: 28.5535, lng: 77.2588 },
    { id: 3, name: 'Qutb Minar', city: 'Delhi', category: 'Historical', distance: '10.8 km', lat: 28.5245, lng: 77.1855 },
    { id: 4, name: 'National Rail Museum', city: 'Delhi', category: 'Modern', distance: '15.0 km', lat: 28.5835, lng: 77.1706 },
];

const InteractiveMap = () => {
    const [sites, setSites] = useState([]);
    const [filterCategory, setFilterCategory] = useState('All');
    const [selectedSite, setSelectedSite] = useState(null);
    const [loading, setLoading] = useState(true);

    // Default center for the map (Leaflet uses [lat, lng] array)
    const center = useMemo(() => [28.6448, 77.2167], []);
    
    // Determine the map center based on selection
    const mapCenter = selectedSite ? [selectedSite.lat, selectedSite.lng] : center;

    // --- 1. Data Simulation ---
    useEffect(() => {
        setTimeout(() => {
            setSites(mockSites);
            setLoading(false);
        }, 500);
    }, []);

    // --- 2. Filtering Logic ---
    const filteredSites = sites.filter(site => 
        filterCategory === 'All' || site.category === filterCategory
    );

    // --- 3. Render Map Component (THE LEAFLET INTEGRATION) ---
    const renderMapComponent = () => (
        <div style={{ height: '80vh', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.15)', overflow: 'hidden' }}>
            <MapContainer
                center={mapCenter}
                zoom={selectedSite ? 14 : 12}
                scrollWheelZoom={false}
                style={{ width: '100%', height: '100%' }}
                key={JSON.stringify(mapCenter)} // Force map re-render/re-center when selection changes
            >
                {/* Base Map Tiles (OpenStreetMap) */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Render Markers for Filtered Sites */}
                {filteredSites.map(site => (
                    <Marker 
                        key={site.id} 
                        position={[site.lat, site.lng]}
                        eventHandlers={{ click: () => setSelectedSite(site) }}
                    >
                        <Popup>
                            <h4 style={{color: 'var(--color-secondary)'}}>{site.name}</h4>
                            <p>{site.category} - {site.distance} away</p>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );

    // --- Main Render ---
    return (
        <div className="gamification-container">
            <h2>📍 Live Map & Cultural Discovery</h2>
            <p>Explore heritage sites, workshops, and events near you in real-time.</p>

            <div className="layout-2-col-sidebar">
                
                {/* Main Content: Map Area */}
                <div>
                    {/* Leaflet map is rendered immediately since no API key dependency */}
                    {loading ? (
                        <div className="skeleton-loader" style={{ height: '80vh', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <h3 style={{color: 'var(--color-primary-text)'}}>Loading Map Data...</h3>
                        </div>
                    ) : (
                        renderMapComponent() 
                    )}
                </div>

                {/* Sidebar: Filters and Site List */}
                <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-lift)' }}>
                    
                    <h3 style={{ borderBottom: '2px solid var(--color-secondary)', paddingBottom: '10px' }}>
                        Nearby Attractions
                    </h3>

                    {/* Filter Buttons */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        {['All', 'Historical', 'Spiritual', 'Modern'].map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                className="info-badge"
                                style={{ 
                                    backgroundColor: filterCategory === cat ? 'var(--color-secondary)' : 'var(--color-background-soft)',
                                    color: filterCategory === cat ? 'white' : 'var(--color-primary-text)',
                                    cursor: 'pointer'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Site List */}
                    <div style={{ maxHeight: 'calc(80vh - 200px)', overflowY: 'auto' }}>
                        {filteredSites.length > 0 ? (
                            filteredSites.map(site => (
                                <MapSiteCard key={site.id} site={site} onSelect={setSelectedSite} />
                            ))
                        ) : (
                            <p>No sites found matching the filter criteria.</p>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Display Details of Selected Site */}
            {selectedSite && (
                <div style={{ marginTop: 'var(--space-lg)', padding: '25px', backgroundColor: 'white', borderLeft: '5px solid var(--color-secondary)', borderRadius: '8px' }}>
                    <h3 style={{color: 'var(--color-secondary)', margin: 0}}>{selectedSite.name} Details</h3>
                    <p>Coordinates: {selectedSite.lat}, {selectedSite.lng}</p>
                    <p>This is where real-time navigation and booking links would appear.</p>
                </div>
            )}
        </div>
    );
};

export default InteractiveMap;