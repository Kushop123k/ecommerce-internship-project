const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
// Note: In a real app, you'd protect the POST, PUT, DELETE routes with admin-only auth middleware.

// @route   GET api/items
// @desc    Get all items with filtering and sorting
// @access  Public
router.get('/', async (req, res) => {
    const { category, sortBy } = req.query;
    try {
        const filter = {};
        if (category) filter.category = category;

        const sort = {};
        if (sortBy === 'price_asc') sort.price = 1;
        if (sortBy === 'price_desc') sort.price = -1;
        
        const items = await Item.find(filter).sort(sort);
        res.json(items);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/items
// @desc    Create a new item
// @access  Public (should be Private/Admin)
router.post('/', async (req, res) => {
    const { name, category, price, description, imageUrl } = req.body;
    try {
        const newItem = new Item({ name, category, price, description, imageUrl });
        const item = await newItem.save();
        res.status(201).json(item);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;