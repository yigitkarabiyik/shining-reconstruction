require('dotenv').config({ path: process.env.ENV_FILE || '.env' });
const { initDb } = require('./db');
const bcrypt = require('bcryptjs');

async function seed() {
    const db = initDb();

    // Seed Admin User
    const adminUsername = process.env.ADMIN_USER || 'REDACTED';
    const adminPassword = process.env.ADMIN_PASS || 'REDACTED';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Hard-force update every time the container starts to avoid sync issues
    db.prepare('DELETE FROM users').run();
    db.prepare(
        'INSERT INTO users (username, password) VALUES (?, ?)'
    ).run(adminUsername, hashedPassword);
    console.log(`Admin user updated to ${adminUsername} with new password.`);

    // Seed Products
    const products = [
        {
            id: "aoralscan-3",
            category: "Ağız İçi Tarayıcılar",
            title: "Aoralscan 3",
            image: "/uploads/elite-1.jpg",
            description: "Hızlı, hassas ve ekonomik ağız içi tarama çözümü. Klinik iş akışınızı dijitalleştirmenin en kolay yolu."
        },
        {
            id: "aoralscan-3-wireless",
            category: "Ağız İçi Tarayıcılar",
            title: "Aoralscan 3 Wireless",
            image: "/uploads/elite-1.jpg",
            description: "Kablo kısıtlaması olmadan özgürce tarama yapın. Aynı hız ve hassasiyet, maksimum hareket kabiliyeti."
        },
        {
            id: "elite",
            category: "Ağız İçi Tarayıcılar",
            title: "Aoralscan Elite",
            image: "/uploads/elite-1.jpg",
            description: "IPG teknolojisi ile donatılmış, fotogrametri hassasiyetinde ölçü alabilen dünyanın ilk ağız içi tarayıcısı."
        },
        {
            id: "elite-wireless-gold",
            category: "Ağız İçi Tarayıcılar",
            title: "Elite Wireless Gold",
            image: "/uploads/elite-1.jpg",
            description: "Kablosuz özgürlük ve Elite serisinin üstün hassasiyeti bir arada. Altın standartlarda dijital ölçü."
        },
        {
            id: "elf",
            category: "Ağız İçi Tarayıcılar",
            title: "Aoralscan Elf",
            image: "/uploads/elite-1.jpg",
            description: "Kompakt, hafif ve ergonomik tasarım. Genç hekimler ve mobil klinikler için ideal dijital asistan."
        },
        {
            id: "metismile-mr",
            category: "Yüz Tarayıcı",
            title: "MetiSmile-MR",
            image: "/uploads/metismile-mr-1.png",
            description: "Dijital teşhis ve tedavi planlaması için yüksek çözünürlüklü 3D yüz tarayıcı. Saniyeler içinde tam yüz dijitalizasyonu."
        },
        {
            id: "accufab-cel",
            category: "ChairSide",
            title: "AccuFab-CEL",
            image: "/uploads/accufab-cel--1.png",
            description: "Yüksek hızlı ve hassas 3D yazıcı ile klinik içi üretimde yeni standart. Rakipsiz yüzey kalitesi ve detay."
        },
        {
            id: "accufab-f1",
            category: "ChairSide",
            title: "AccuFab-F1",
            image: "/uploads/accufab-f1.png",
            description: "Güvenilir ve çok yönlü dental 3D yazıcı. Geniş malzeme desteği ile tüm dental endikasyonlar için uygun."
        },
        {
            id: "fabcure-2",
            category: "ChairSide",
            title: "FabCure 2",
            image: "/uploads/elite-1.jpg",
            description: "Güçlü ışık yoğunluğu ve homojen kürleme ile maksimum malzeme performansı sağlayan sertleştirme ünitesi."
        },
        {
            id: "fabcure-n2",
            category: "ChairSide",
            title: "FabCure N2",
            image: "/uploads/fabcure-n2-1.png",
            description: "Geniş iç hacim ve akıllı kontrol sistemine sahip profesyonel dental kürleme cihazı."
        },
        {
            id: "fabwash",
            category: "ChairSide",
            title: "FabWash",
            image: "/uploads/fabwash-1.jpg",
            description: "Tam otomatik yıkama ünitesi. 3D baskı sonrası temizlik sürecini standartlaştırır ve kolaylaştırır."
        },
        {
            id: "lync",
            category: "ChairSide",
            title: "Lync",
            image: "/uploads/elite-1.jpg",
            description: "Klinik ve laboratuvar arası iletişimi ve veri yönetimini optimize eden bulut tabanlı dental platform çözümü."
        },
        {
            id: "e-motion",
            category: "ChairSide",
            title: "E-Motion",
            image: "/uploads/elite-1.jpg",
            description: "Klinik içi üretim için kompakt ve verimli dental işleme ünitesi. Hassas restorasyonlar için ideal."
        }
    ];

    const insert = db.prepare('INSERT OR IGNORE INTO products (id, category, title, image, description) VALUES (?, ?, ?, ?, ?)');
    for (const p of products) {
        insert.run(p.id, p.category, p.title, p.image, p.description);
    }

    console.log('Database seeded successfully.');
    process.exit(0);
}

seed().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
