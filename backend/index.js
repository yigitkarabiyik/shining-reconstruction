require('dotenv').config({ path: process.env.ENV_FILE || '.env' });
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { initDb } = require('./db');

const app = express();

// --- PROXY TRUST ---
// Enable trust proxy so rate limiter can see real IP through Nginx
app.set('trust proxy', 1);

const HOST = '0.0.0.0';
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY) { console.error('HATA: JWT_SECRET tanimli degil, uygulama baslatilmadi.'); process.exit(1); }

// --- SECURITY MIDDLEWARE ---

app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }, // Allow images to be loaded from frontend
    contentSecurityPolicy: false, // Disabled for easier integration with React during dev/test
}));

// 2. Rate Limiting
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 500, // Increased limit to ensure images/assets don't get blocked
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests, please try again later.' }
});

const leadLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 10, // Slightly more lenient
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: '1 saat sonra yada baska bir cihazdan tekrar deneyin' }
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many login attempts. Try again in 15 minutes.' }
});

app.use(cors());
app.use(express.json());

// Move static uploads ABOVE general rate limiter to ensure images are always served
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(generalLimiter);

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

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

const db = initDb();

// --- PUBLIC ENDPOINTS ---

app.get('/api/products', (req, res) => {
    const { category } = req.query;
    try {
        let query = `
            SELECT p.*, GROUP_CONCAT(c.id || ':' || pc.display_order) as category_data
            FROM products p
            LEFT JOIN product_categories pc ON p.id = pc.product_id
            LEFT JOIN categories c ON pc.category_id = c.id
            WHERE p.active = 1
        `;
        
        let params = [];
        if (category) {
            query += ` AND p.id IN (SELECT product_id FROM product_categories pc JOIN categories c ON pc.category_id = c.id WHERE c.name = ?)`;
            params.push(category);
        }

        query += ` GROUP BY p.id`;
        
        if (category) {
            query += ` ORDER BY (SELECT display_order FROM product_categories pc2 JOIN categories c2 ON pc2.category_id = c2.id WHERE pc2.product_id = p.id AND c2.name = ?) ASC`;
            params.push(category);
        } else {
            query += ` ORDER BY p.id ASC`;
        }
        
        const rows = db.prepare(query).all(...params);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/categories', (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM categories ORDER BY name ASC').all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/settings', (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM settings').all();
        const settings = rows.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
        res.json(settings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Unified Lead Submission
app.post('/api/leads', leadLimiter, async (req, res) => {
    const { firstName, lastName, email, phone, productContext, source } = req.body;
    
    if (!lastName || !phone) {
        return res.status(400).json({ message: 'Soyadı ve Telefon alanları zorunludur' });
    }

    try {
        // 1. Save to DB
        db.prepare(`
            INSERT INTO leads (first_name, last_name, email, phone, product_context, source) 
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(firstName, lastName, email || '', phone, productContext, source || 'Website');

        // 2. Forward to Zoho based on source
        let ZOHO_URL = 'https://forms.zohopublic.com/dealdent1/form/ShiningcomLeadFormu/formperma/_npkMYJxs7MZlFanAD9lfHG2UAHM6la_nQf01-sCxLg/htmlRecords/submit';
        const formData = new URLSearchParams();

        if (source === 'Landing Page') {
            ZOHO_URL = 'https://forms.zohopublic.com/dealdent1/form/SAILANDLEARNLANDINGPAGE/formperma/FwH6v1pkov93aOXcBahxYP1AwKiqL2DHYIdLz80Oc9M/htmlRecords/submit';
            formData.append('SingleLine', firstName || '');
            formData.append('SingleLine1', lastName);
            formData.append('Email', email || '');
            formData.append('PhoneNumber_countrycode', phone);
            formData.append('Dropdown1', productContext); // Date choice in landing page context
        } else {
            formData.append('SingleLine1', firstName || '');
            formData.append('SingleLine', lastName);
            formData.append('PhoneNumber_countrycode', phone);
            formData.append('Dropdown', 'Web-Chat');
        }
        
        fetch(ZOHO_URL, {
            method: 'POST',
            body: formData,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }).catch(err => console.error('Zoho Forward Error:', err));

        res.status(201).json({ message: 'Lead received successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- AUTH ---

app.post('/api/auth/login', loginLimiter, async (req, res) => {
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

// --- ADMIN ENDPOINTS ---

// Lead Management
app.get('/api/admin/leads', authenticateToken, (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/products', authenticateToken, (req, res) => {
    try {
        const rows = db.prepare(`
            SELECT p.*, GROUP_CONCAT(c.id || ':' || pc.display_order) as category_data
            FROM products p
            LEFT JOIN product_categories pc ON p.id = pc.product_id
            LEFT JOIN categories c ON pc.category_id = c.id
            GROUP BY p.id
        `).all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.patch('/api/admin/products/reorder', authenticateToken, (req, res) => {
    const { category_id, product_orders } = req.body;
    try {
        const transaction = db.transaction(() => {
            const updateOrder = db.prepare('UPDATE product_categories SET display_order = ? WHERE product_id = ? AND category_id = ?');
            product_orders.forEach(po => {
                updateOrder.run(po.order, po.id, category_id);
            });
        });
        transaction();
        res.json({ message: 'Orders updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/products', authenticateToken, (req, res) => {
    const { id, title, image, description, active, category_ids } = req.body;
    try {
        const transaction = db.transaction(() => {
            db.prepare('INSERT INTO products (id, title, image, description, active) VALUES (?, ?, ?, ?, ?)')
              .run(id, title, image, description, active !== undefined ? active : 1);
            
            if (category_ids && Array.isArray(category_ids)) {
                const insertLink = db.prepare('INSERT INTO product_categories (product_id, category_id, display_order) VALUES (?, ?, ?)');
                category_ids.forEach(cat => {
                    const catId = typeof cat === 'object' ? cat.id : cat;
                    const order = typeof cat === 'object' ? cat.order : 0;
                    insertLink.run(id, catId, order);
                });
            }
        });
        transaction();
        res.status(201).json({ message: 'Product created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/admin/products/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const { title, image, description, active, category_ids } = req.body;
    try {
        const transaction = db.transaction(() => {
            db.prepare('UPDATE products SET title = ?, image = ?, description = ?, active = ? WHERE id = ?')
              .run(title, image, description, active, id);
            
            db.prepare('DELETE FROM product_categories WHERE product_id = ?').run(id);
            if (category_ids && Array.isArray(category_ids)) {
                const insertLink = db.prepare('INSERT INTO product_categories (product_id, category_id, display_order) VALUES (?, ?, ?)');
                category_ids.forEach(cat => {
                    const catId = typeof cat === 'object' ? cat.id : cat;
                    const order = typeof cat === 'object' ? cat.order : 0;
                    insertLink.run(id, catId, order);
                });
            }
        });
        transaction();
        res.json({ message: 'Product updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/products/:id', authenticateToken, (req, res) => {
    try {
        db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/categories', authenticateToken, (req, res) => {
    const { name } = req.body;
    try {
        db.prepare('INSERT INTO categories (name) VALUES (?)').run(name);
        res.status(201).json({ message: 'Category created' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/categories/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    try {
        const cat = db.prepare('SELECT is_system FROM categories WHERE id = ?').get(id);
        if (cat && cat.is_system) return res.status(403).json({ message: 'System category cannot be deleted' });
        
        db.prepare('DELETE FROM categories WHERE id = ?').run(id);
        res.json({ message: 'Category deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/settings', authenticateToken, (req, res) => {
    const { settings } = req.body;
    try {
        const upsert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
        for (const [key, value] of Object.entries(settings)) upsert.run(key, value);
        res.json({ message: 'Settings updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/upload', authenticateToken, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');
    res.json({ url: `/uploads/${req.file.filename}` });
});

app.listen(PORT, HOST, () => console.log(`Backend running on http://${HOST}:${PORT}`));
