import React from 'react';

const ItemCard = ({ item, onAddToCart }) => {
    return (
        <div className="card">
            <img src={item.imageUrl} alt={item.name} className="card-img" />
            <div className="card-body">
                <h3 className="card-title">{item.name}</h3>
                <p className="card-category">{item.category}</p>
                <p className="card-price">${item.price.toFixed(2)}</p>
                <button onClick={() => onAddToCart(item._id)} className="btn btn-secondary">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ItemCard;