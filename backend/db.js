const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, process.env.DB_PATH || 'data/database.sqlite');

function initDb() {
    const db = new Database(dbPath);

    // 1. Categories table
    db.exec(`
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            is_system INTEGER DEFAULT 0
        );
    `);

    // Ensure is_system exists for older databases
    const catCols = db.prepare("PRAGMA table_info(categories)").all().map(c => c.name);
    if (!catCols.includes('is_system')) {
        db.exec("ALTER TABLE categories ADD COLUMN is_system INTEGER DEFAULT 0");
    }

    // 2. Products table
    db.exec(`
        CREATE TABLE IF NOT EXISTS products (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            image TEXT NOT NULL,
            description TEXT NOT NULL,
            active INTEGER DEFAULT 1
        );
    `);

    // 3. Product to Categories (Join Table)
    db.exec(`
        CREATE TABLE IF NOT EXISTS product_categories (
            product_id TEXT NOT NULL,
            category_id INTEGER NOT NULL,
            display_order INTEGER DEFAULT 0,
            PRIMARY KEY (product_id, category_id),
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
        );
    `);

    // 4. Leads table (New)
    db.exec(`
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT,
            last_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            product_context TEXT,
            source TEXT DEFAULT 'Website',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

    // 5. Settings table
    db.exec(`
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
    `);

    // 6. Users table
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        );
    `);

    return db;
}

module.exports = { initDb };
