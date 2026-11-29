require('dotenv').config({ path: process.env.ENV_FILE || '.env' });
const { initDb } = require('./db');
const bcrypt = require('bcryptjs');

async function seed() {
    const db = initDb();

    // 1. Seed Admin User
    const adminUsername = process.env.ADMIN_USER;
    const adminPassword = process.env.ADMIN_PASS;
    if (!adminUsername || !adminPassword) { console.error('HATA: ADMIN_USER ve ADMIN_PASS tanimli olmali.'); process.exit(1); }
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    db.prepare('DELETE FROM users').run();
    db.prepare(
        'INSERT INTO users (username, password) VALUES (?, ?)'
    ).run(adminUsername, hashedPassword);

    // 2. Seed System Categories
    const systemCategories = [
        { name: 'Ana Sayfa', is_system: 1 },
        { name: 'Ağız İçi Tarayıcılar', is_system: 0 },
        { name: 'Yüz Tarayıcı', is_system: 0 },
        { name: 'ChairSide', is_system: 0 }
    ];
    
    const insertCat = db.prepare('INSERT OR IGNORE INTO categories (name, is_system) VALUES (?, ?)');
    for (const cat of systemCategories) {
        insertCat.run(cat.name, cat.is_system);
    }

    // 3. Initial Product-Category Linking (For known IDs)
    const homeCat = db.prepare('SELECT id FROM categories WHERE name = ?').get('Ana Sayfa');
    const scannerCat = db.prepare('SELECT id FROM categories WHERE name = ?').get('Ağız İçi Tarayıcılar');
    
    const ecosystemIds = ["elite", "metismile-mr", "accufab-f1", "fabcure-n2", "fabwash"];
    const insertLink = db.prepare('INSERT OR IGNORE INTO product_categories (product_id, category_id, display_order) VALUES (?, ?, ?)');
    
    if (homeCat) {
        ecosystemIds.forEach((id, idx) => {
            insertLink.run(id, homeCat.id, idx + 1);
        });
    }

    // Link everything else to a default category if applicable
    const allProducts = db.prepare('SELECT id FROM products').all();
    if (scannerCat) {
        allProducts.forEach(p => {
            if (p.id.includes('scan') || p.id.includes('elite') || p.id.includes('elf')) {
                insertLink.run(p.id, scannerCat.id, 0);
            }
        });
    }

    console.log('Database migrated to Many-to-Many architecture.');
    process.exit(0);
}

seed().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
