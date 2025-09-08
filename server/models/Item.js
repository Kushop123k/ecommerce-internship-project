const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    description: { type: String },
    imageUrl: { type: String, default: 'https://placehold.co/600x400' }
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);