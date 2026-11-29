# 📋 OpenClaw Rutin Sistem Sağlık ve Dağıtım Kontrol Listesi (Checklist)

Bu liste, projelerin (özellikle Docker + Nginx mimarisinde) sorunsuz çalışması için her büyük güncelleme sonrası yapılacak kontrolleri içerir.

## 1. 🏗️ Docker & Konteyner Katmanı
- [ ] **Build Cache:** Önemli dosya değişikliklerinde (örn: assets) `docker compose build --no-cache` kullanıldı mı?
- [ ] **Port Çakışması:** Host üzerindeki portlar (`3002`, `3003` vb.) ile konteyner içindeki servis portları (`5000`, `80` vb.) doğru eşleşti mi?
- [ ] **Volume Mounts:** Veritabanı (`data/`) ve yüklenen resimler (`uploads/`) için `volumes` tanımları kalıcı (persistent) mı?
- [ ] **Restart Policy:** Konteynerler `unless-stopped` modunda mı?

## 2. 🌍 Nginx & Host Katmanı
- [ ] **Proxy Headers:** `X-Forwarded-For` ve `X-Real-IP` başlıkları backend'e iletiliyor mu?
- [ ] **Static Assets:** Resim istekleri (`/uploads/`) Nginx tarafından engellenmeden backend'e veya doğru klasöre yönlendiriliyor mu?
- [ ] **SSL (Certbot):** Sertifikalar güncel mi ve port 80'den 443'e yönlendirme aktif mi?
- [ ] **Config Test:** `nginx -t` komutu hatasız dönüyor mu?

## 3. ⚙️ Backend & API Katmanı
- [ ] **Proxy Trust:** Express'te `app.set('trust proxy', 1)` ayarı yapıldı mı? (Rate limit doğruluğu için).
- [ ] **Security Headers (Helmet):** `crossOriginResourcePolicy` ayarı frontend'in resim çekmesine izin veriyor mu?
- [ ] **DB Migrations:** Veritabanı şeması (`leads`, `products` vb.) kodun beklediği tüm yeni sütunları içeriyor mu?
- [ ] **Error Logs:** `docker logs --tail 50 <container>` çıktısında SyntaxError veya Runtime hatası var mı?

## 4. 💻 Frontend & UI Katmanı
- [ ] **API Endpoint:** Frontend istekleri `/api/` üzerinden mi gidiyor? (Mutlak URL yerine göreceli path kullanımı).
- [ ] **Asset Paths:** Dosya isimlerinde Türkçe/Özel karakterler var mı? (Tüm isimler `kucuk-harf-ve-tire` formatında olmalı).
- [ ] **Form Submission:** Form gönderildiğinde hem Frontend onayı hem de Backend DB/Zoho kaydı gerçekleşiyor mu?

## 📂 Dosya İsimlendirme Kuralı (Kritik)
- Dosya ve klasör isimlerinde asla: `ö, ç, ş, ı, ğ, ü` kullanma.
- Boşluk yerine tire `-` veya alt tire `_` kullan.
- **Örnek:** `onder-ozdenkaya.jpg` ✅ | `Önder Özdenkaya.jpg` ❌
