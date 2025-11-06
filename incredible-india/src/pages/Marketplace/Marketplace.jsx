import React, { useState, useEffect } from 'react';
import MarketItemCard from '../../components/Cards/MarketItemCard';

const mockItems = [
    { id: 201, name: 'Handwoven Kanchipuram Silk Saree', price: 15000, category: 'Textiles', seller: 'Shanti Weavers' },
    { id: 202, name: 'Brass Temple Lamp (Diya)', price: 1200, category: 'Metalwork', seller: 'Prakash Artifacts' },
    { id: 203, name: 'Terracotta Horse Figurine', price: 650, category: 'Pottery', seller: 'Ramesh Clay Arts' },
    { id: 204, name: 'Miniature Painting Kit', price: 2800, category: 'Art Supplies', seller: 'Artisan Hub' },
];

const Marketplace = () => {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // API call simulation
        setTimeout(() => {
            setItems(mockItems);
            setLoading(false);
        }, 500);
    }, []);

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
    };

    const filteredItems = items.filter(item => {
        return filter === 'All' || item.category === filter;
    });

    return (
        <div className="marketplace-container">
            <h2>🛍️ Artisan Marketplace: Shop Authentic India</h2>
            <p>Support local artisans by purchasing handmade crafts, textiles, and traditional art directly from their communities.</p>

            <button className="btn-primary navbar-auth-btn" style={{marginBottom: '20px', marginRight: '10px'}}>
                + Sell Your Creations
            </button>

            <div className="marketplace-filter-bar">
                <select value={filter} onChange={handleFilterChange} className="marketplace-select">
                    <option value="All">All Categories</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Metalwork">Metalwork</option>
                    <option value="Pottery">Pottery</option>
                    <option value="Art Supplies">Art Supplies</option>
                </select>
            </div>

            {loading ? (
                <p>Loading marketplace items...</p> 
            ) : filteredItems.length === 0 ? (
                <p>No items found in this category.</p>
            ) : (
                <div className="market-grid">
                    {filteredItems.map(item => (
                        <MarketItemCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Marketplace;