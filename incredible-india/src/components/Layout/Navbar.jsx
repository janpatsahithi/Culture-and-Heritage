// src/components/Layout/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    // Placeholder for authentication state
    const isAuthenticated = false; 

    return (
        <nav className="navbar">
            {/* 1. Logo & Brand Name (Aligned Left) */}
            <Link to="/" className="navbar-logo">
                <span style={{fontSize: '28px', color: 'var(--color-secondary)'}}>ॐ</span> Incredible India
            </Link>
            
            {/* 2. Navigation Links and Auth Block (Aligned Right) */}
            <div style={{display: 'flex', alignItems: 'center', gap: '40px'}}>
                
                {/* Navigation Links Group (Icon + Text style) */}
                <div className="navbar-links-compact">
                    
                    <Link to="/tours" className="navbar-link">
                        <span style={{marginRight: '5px'}}>📍</span> Cultural Tours
                    </Link>
                    <Link to="/workshops" className="navbar-link">
                        <span style={{marginRight: '5px'}}>🎨</span> Workshops
                    </Link>
                    <Link to="/quizzes" className="navbar-link">
                        <span style={{marginRight: '5px'}}>🏆</span> Gamification
                    </Link>
                    <Link to="/marketplace" className="navbar-link">
                        <span style={{marginRight: '5px'}}>🛍️</span> Marketplace
                    </Link>
                    
                    {/* === INTERACTIVE MAP LINK ADDED HERE === */}
                    <Link to="/map" className="navbar-link">
                        <span style={{marginRight: '5px'}}>🗺️</span> Live Map
                    </Link>
                    
                </div>

                {/* Auth Block (Sign In + Get Started Button) */}
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <Link to="/login" style={{
                        color: 'var(--color-text-light)', 
                        fontWeight: '600', 
                        padding: '10px 15px',
                        textDecoration: 'none'
                    }}>
                        <span style={{marginRight: '5px'}}>👤</span> Sign In
                    </Link>
                    
                    <Link to="/signup" className="btn-primary" style={{
                        backgroundColor: 'var(--color-button-primary)',
                        color: 'var(--color-primary-text)',
                        padding: '10px 20px',
                        borderRadius: '30px', 
                        fontWeight: 'bold',
                        boxShadow: 'none', 
                        textDecoration: 'none',
                        transition: 'background-color 0.3s',
                        marginTop: '0px'
                    }}>
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;