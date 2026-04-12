require('dotenv').config({ path: process.env.ENV_FILE || '.env' });
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'REDACTED';

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Database Initialization (Synchronous for better-sqlite3)
const db = initDb();
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

// Public: Get Active Products
app.get('/api/products', (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM products WHERE active = 1').all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '8h' });
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Get All Products
app.get('/api/admin/products', authenticateToken, (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM products').all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Create Product
app.post('/api/admin/products', authenticateToken, (req, res) => {
    const { id, category, title, image, description, active } = req.body;
    try {
        db.prepare(
            'INSERT INTO products (id, category, title, image, description, active) VALUES (?, ?, ?, ?, ?, ?)'
        ).run(id, category, title, image, description, active === undefined ? 1 : active);
        res.status(201).json({ message: 'Product created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Update Product
app.put('/api/admin/products/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const { category, title, image, description, active } = req.body;
    try {
        db.prepare(
            'UPDATE products SET category = ?, title = ?, image = ?, description = ?, active = ? WHERE id = ?'
        ).run(category, title, image, description, active, id);
        res.json({ message: 'Product updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Delete Product
app.delete('/api/admin/products/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    try {
        db.prepare('DELETE FROM products WHERE id = ?').run(id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Upload Image
app.post('/api/admin/upload', authenticateToken, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');
    res.json({ url: `/uploads/${req.file.filename}` });
});
