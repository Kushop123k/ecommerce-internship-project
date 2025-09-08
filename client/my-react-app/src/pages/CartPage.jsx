import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const CartPage = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useContext(AuthContext);

    const fetchCartItems = async () => {
        if (!isAuthenticated) return;
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:5000/api/cart');
            setCartItems(res.data);
        } catch (err) {
            console.error("Failed to fetch cart", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCartItems();
    }, [isAuthenticated]);

    const handleRemoveFromCart = async (itemId) => {
        try {
            await axios.post('http://localhost:5000/api/cart/remove', { itemId });
            // Refresh cart items after removal
            fetchCartItems(); 
        } catch (err) {
            alert('Error removing item from cart.');
        }
    };
    
    if (loading) return <p>Loading your cart...</p>;

    const totalPrice = cartItems.reduce((total, current) => total + current.item.price * current.quantity, 0);

    return (
        <div className="cart-container">
            <h2>Your Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map(({ item, quantity }) => (
                        <div key={item._id} className="cart-item">
                            <img src={item.imageUrl} alt={item.name} />
                            <div className="cart-item-details">
                                <h3>{item.name}</h3>
                                <p>Price: ${item.price.toFixed(2)}</p>
                                <p>Quantity: {quantity}</p>
                            </div>
                            <button onClick={() => handleRemoveFromCart(item._id)} className="btn btn-danger">
                                Remove
                            </button>
                        </div>
                    ))}
                    <div className="cart-total">
                        <h3>Total: ${totalPrice.toFixed(2)}</h3>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartPage;