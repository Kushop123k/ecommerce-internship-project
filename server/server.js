const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

// Initialize Express App
const app = express();

// Connect to Database
connectDB();

// --- Middleware ---
// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors());
// Enable express.json middleware to parse JSON request bodies
app.use(express.json({ extended: false }));


// --- Define API Routes ---
app.get('/', (req, res) => res.send('E-commerce API is running...'));

// Authentication routes (for user signup and login)
app.use('/api/auth', require('./routes/auth'));

// Item/Product routes (for CRUD operations and filtering)
app.use('/api/items', require('./routes/items'));

// Cart routes (for adding, removing, and viewing cart items)
app.use('/api/cart', require('./routes/cart'));


// --- Server Initialization ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started successfully on port ${PORT}`));