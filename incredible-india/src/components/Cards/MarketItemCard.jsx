import React from 'react';

const MarketItemCard = ({ item }) => {
    return (
        <div className="item-card">
            <img 
                src={`https://picsum.photos/280/250?random=${item.id}`} 
                alt={item.name} 
                className="item-card-image" 
            />
            <div className="item-card-content">
                <h3>{item.name}</h3>
                <p className="item-card-price">₹{item.price.toLocaleString('en-IN')}</p>
                <p className="item-card-seller">Sold by: {item.seller}</p>
                <p className="tour-card-category">{item.category}</p>
                <button className="item-card-buy-btn">Buy Now</button>
            </div>
        </div>
    );
};

export default MarketItemCard;