import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import ItemCard from '../components/ItemCard';

const HomePage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ category: '', sortBy: '' });
    const { isAuthenticated } = useContext(AuthContext);

    const fetchItems = async () => {
        setLoading(true);
        try {
            const { category, sortBy } = filters;
            const res = await axios.get(`http://localhost:5000/api/items`, {
                params: { category, sortBy }
            });
            setItems(res.data);
        } catch (err) {
            console.error("Failed to fetch items", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchItems();
    }, [filters]);

    const handleFilterChange = e => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleAddToCart = async (itemId) => {
        if (!isAuthenticated) {
            alert('Please log in to add items to your cart.');
            return;
        }
        try {
            const body = { itemId, quantity: 1 };
            await axios.post('http://localhost:5000/api/cart/add', body);
            alert('Item added to cart!');
        } catch (err) {
            alert('Error adding item to cart.');
        }
    };

    return (
        <div>
            <div className="filters">
                <select name="category" value={filters.category} onChange={handleFilterChange}>
                    <option value="">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Books">Books</option>
                    <option value="Clothing">Clothing</option>
                </select>
                <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
                    <option value="">Sort By</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                </select>
            </div>
            {loading ? (
                <p>Loading items...</p>
            ) : (
                <div className="items-grid">
                    {items.map(item => (
                        <ItemCard key={item._id} item={item} onAddToCart={handleAddToCart} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default HomePage;