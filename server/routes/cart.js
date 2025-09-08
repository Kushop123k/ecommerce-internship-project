const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Item = require('../models/Item');

// @route   GET api/cart
// @desc    Get user's shopping cart
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('cart.item');
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/cart/add
// @desc    Add an item to cart
// @access  Private
router.post('/add', auth, async (req, res) => {
    const { itemId, quantity } = req.body;
    try {
        const user = await User.findById(req.user.id);
        const item = await Item.findById(itemId);
        if (!item) return res.status(404).json({ msg: 'Item not found' });

        const cartItemIndex = user.cart.findIndex(ci => ci.item.toString() === itemId);

        if (cartItemIndex > -1) {
            // Item already in cart, update quantity
            user.cart[cartItemIndex].quantity += quantity;
        } else {
            // Add new item to cart
            user.cart.push({ item: itemId, quantity });
        }

        await user.save();
        const populatedUser = await User.findById(req.user.id).populate('cart.item');
        res.json(populatedUser.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/cart/remove
// @desc    Remove an item from cart
// @access  Private
router.post('/remove', auth, async (req, res) => {
    const { itemId } = req.body;
    try {
        const user = await User.findById(req.user.id);
        user.cart = user.cart.filter(({ item }) => item.toString() !== itemId);

        await user.save();
        const populatedUser = await User.findById(req.user.id).populate('cart.item');
        res.json(populatedUser.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;